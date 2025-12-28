import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import GlobalView from '../../../components/GlobalView';
import QuestionHeader from '../../../components/QuestionHeader';
import ChatComp from '../../../components/ChatComp';
import { appImages, colors } from '../../../services';
import SendMessageComp from '../../../components/SendMessageComp';
import StorageService from '../../../services/storageService';
import ChatHeader from '../../../components/ChatHeader';
import { auth, database } from '../../../services/config/firebaseConfig';
// Notifications are delivered by Cloud Functions; do not send from client
import {
  setCurrentChatRoom,
  addMessage,
  setMessages,
  clearMessages,
  setLoading,
  setError,
  clearError,
} from '../../../redux/Slices/chatSlice';

const ChatScreen = ({ navigation, route }) => {
  const [isMessage, setIsMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const flatListRef = useRef(null);
  const realTimeListenerRef = useRef(null); // Ref to store real-time listener

  // Redux state and dispatch
  const dispatch = useDispatch();
  const { messages, loading, error, currentChatRoom } = useSelector(
    state => state.chat,
  );
  const { loading: authLoading } = useSelector(state => state.auth);

  // Get chat room ID and other user from route params
  const chatRoomId = route?.params?.chatRoomId || 'default_chat';
  const otherUser = route?.params?.otherUser;

  useEffect(() => {
    // Get current user
    const user = auth().currentUser;
    if (user) {
      setCurrentUser(user);
    } else {
      Alert.alert('Error', 'User not authenticated');
      navigation.goBack();
      return;
    }

    // Initialize chat room and fetch data
    const initializeChat = async () => {
      try {
        // Set current chat room in Redux
        dispatch(setCurrentChatRoom(chatRoomId));

        // Clear previous messages when switching chat rooms
        dispatch(clearMessages());
        dispatch(clearError());

        // Set initial loading state
        setInitialLoading(true);

        // Fetch initial messages from Firebase
        const messagesRef = database().ref(`chats/${chatRoomId}/messages`);
        const snapshot = await messagesRef
          .orderByChild('timestamp')
          .once('value');

        const messages = [];
        snapshot?.forEach(childSnapshot => {
          const messageData = childSnapshot.val();
          if (messageData) {
            messages.push({
              id: childSnapshot.key,
              ...messageData,
            });
          }
        });

        // Update Redux state with fetched messages
        dispatch(setMessages(messages));
        setInitialLoading(false);

        // Auto scroll to bottom after initial load
        setTimeout(() => {
          if (flatListRef?.current && messages?.length > 0) {
            try {
              flatListRef.current?.scrollToEnd({ animated: false });
            } catch (error) {
              console.log('Initial scroll error:', error);
            }
          }
        }, 200);

        // Note: Real-time listener will be set up by useFocusEffect when user enters chat screen
      } catch (error) {
        console.error('Error initializing chat:', error);
        dispatch(setError('Failed to load chat messages'));
        setInitialLoading(false);
      }
    };

    // Initialize chat when component mounts or chatRoomId changes
    initializeChat();

    // Cleanup real-time listener on unmount
    return () => {
      cleanupRealTimeListener();
    };
  }, [chatRoomId, navigation, dispatch]);

  // Auto scroll when messages change
  useEffect(() => {
    if (messages?.length > 0 && flatListRef?.current) {
      // Use requestAnimationFrame for better timing
      requestAnimationFrame(() => {
        setTimeout(() => {
          try {
            flatListRef.current?.scrollToEnd({ animated: true });
          } catch (error) {
            console.log('Auto scroll error:', error);
          }
        }, 50);
      });
    }
  }, [messages?.length]);

  // Mark messages as read when chat screen is focused
  useFocusEffect(
    React.useCallback(() => {
      if (currentUser && chatRoomId) {
        // Mark all messages as read when user enters chat screen
        markAllMessagesAsRead();

        // Set up real-time listener only when user is in chat screen
        setupRealTimeListener();

        // Set user presence as in chat
        const presenceRef = database().ref(`presence/${currentUser.uid}`);
        presenceRef.set({
          isInChat: true,
          chatRoomId: chatRoomId,
          lastSeen: database.ServerValue.TIMESTAMP,
        });
      }

      // Cleanup listener when user leaves chat screen
      return () => {
        cleanupRealTimeListener();

        // Set user presence as not in chat
        if (currentUser) {
          const presenceRef = database().ref(`presence/${currentUser.uid}`);
          presenceRef.set({
            isInChat: false,
            lastSeen: database.ServerValue.TIMESTAMP,
          });
        }
      };
    }, [currentUser, chatRoomId]),
  );

  // Function to set up real-time listener for messages
  const setupRealTimeListener = () => {
    if (!currentUser || !chatRoomId) return;

    const messagesRef = database().ref(`chats/${chatRoomId}/messages`);

    // Clean up existing listener if any
    if (realTimeListenerRef.current) {
      messagesRef.off('value', realTimeListenerRef.current);
    }

    // Set up new real-time listener
    const unsubscribe = messagesRef
      .orderByChild('timestamp')
      .on('value', snapshot => {
        const realTimeMessages = [];
        snapshot?.forEach(childSnapshot => {
          const messageData = childSnapshot.val();
          if (messageData) {
            realTimeMessages.push({
              id: childSnapshot.key,
              ...messageData,
            });
          }
        });

        // Update Redux state with real-time messages
        dispatch(setMessages(realTimeMessages));

        // Auto scroll to bottom when new messages arrive
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (flatListRef?.current && realTimeMessages?.length > 0) {
              try {
                flatListRef.current?.scrollToEnd({ animated: true });
              } catch (error) {
                console.log('Real-time scroll error:', error);
              }
            }
          }, 100);
        });
      });

    // Store listener reference for cleanup
    realTimeListenerRef.current = unsubscribe;
  };

  // Function to cleanup real-time listener
  const cleanupRealTimeListener = () => {
    if (realTimeListenerRef.current) {
      const messagesRef = database().ref(`chats/${chatRoomId}/messages`);
      messagesRef.off('value', realTimeListenerRef.current);
      realTimeListenerRef.current = null;
    }
  };

  // Function to mark all messages as read by updating their read status
  const markAllMessagesAsRead = async () => {
    try {
      if (!currentUser || !chatRoomId) return;

      const messagesRef = database().ref(`chats/${chatRoomId}/messages`);
      const snapshot = await messagesRef.once('value');

      const updates = {};
      snapshot?.forEach(childSnapshot => {
        const messageData = childSnapshot.val();
        if (messageData && messageData.senderId !== currentUser.uid) {
          // Mark message as read for current user
          updates[`${childSnapshot.key}/readBy/${currentUser.uid}`] = true;
        }
      });

      if (Object.keys(updates).length > 0) {
        await messagesRef.update(updates);
      }
    } catch (error) {
      console.error('Error marking messages as read:', error);
    }
  };

  const onSendMessage = async () => {
    console.log('Sending message:', isMessage);
    if (!isMessage?.trim() || !currentUser) return;

    // Don't show loading for sending messages
    dispatch(clearError());

    try {
      // Get the other user's ID from the chat room ID
      const chatRoomParts = chatRoomId.split('_');
      const otherUserId = chatRoomParts.find(id => id !== currentUser?.uid);

      // Check if the other user is currently in the chat screen
      let isReceiverInChat = false;
      try {
        const presenceRef = database().ref(`presence/${otherUserId}`);
        const presenceSnapshot = await presenceRef.once('value');
        const presenceData = presenceSnapshot.val();
        isReceiverInChat =
          presenceData?.isInChat === true &&
          presenceData?.chatRoomId === chatRoomId;
      } catch (error) {
        console.error('Error checking receiver presence:', error);
        // Default to false if we can't check presence
        isReceiverInChat = false;
      }

      const messageData = {
        message: isMessage.trim(),
        senderId: currentUser?.uid,
        senderName: currentUser?.displayName || 'User',
        timestamp: database.ServerValue.TIMESTAMP,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        messageType: 'text',
        readBy: {
          [currentUser?.uid]: true, // Sender has read the message
          [otherUserId]: isReceiverInChat, // Receiver's read status based on if they're in chat
        },
      };

      // Add message to Firebase Realtime Database
      await database().ref(`chats/${chatRoomId}/messages`).push(messageData);

      // Cloud Function will send notification upon message creation

      // Clear input
      setIsMessage('');

      // Scroll to bottom after sending message
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (flatListRef?.current) {
            try {
              flatListRef.current?.scrollToEnd({ animated: true });
            } catch (error) {
              console.log('Send message scroll error:', error);
            }
          }
        }, 50);
      });
    } catch (error) {
      console.error('Error sending message:', error);
      dispatch(setError('Failed to send message. Please try again.'));
      Alert.alert('Error', 'Failed to send message. Please try again.');
    }
  };

  const onSendVoiceMessage = async (audioPath, duration) => {
    if (!currentUser || !audioPath) return;

    try {
      // Get the other user's ID from the chat room ID
      const chatRoomParts = chatRoomId.split('_');
      const otherUserId = chatRoomParts.find(id => id !== currentUser?.uid);

      // Check if the other user is currently in the chat screen
      let isReceiverInChat = false;
      try {
        const presenceRef = database().ref(`presence/${otherUserId}`);
        const presenceSnapshot = await presenceRef.once('value');
        const presenceData = presenceSnapshot.val();
        isReceiverInChat =
          presenceData?.isInChat === true &&
          presenceData?.chatRoomId === chatRoomId;
      } catch (error) {
        console.error('Error checking receiver presence:', error);
        isReceiverInChat = false;
      }

      // Upload voice message to Firebase Storage
      const VoiceService = require('../../../services/voiceService').default;
      const fileName = `voice_${Date.now()}.m4a`;

      console.log('Uploading voice message:', { audioPath, fileName });
      const voiceUrl = await VoiceService.uploadVoiceMessage(
        audioPath,
        currentUser.uid,
        fileName,
      );
      console.log('Voice message uploaded successfully:', voiceUrl);

      const messageData = {
        message: `Voice message (${Math.floor(duration / 60)}:${(duration % 60)
          .toString()
          .padStart(2, '0')})`,
        senderId: currentUser?.uid,
        senderName: currentUser?.displayName || 'User',
        timestamp: database.ServerValue.TIMESTAMP,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        messageType: 'voice',
        voiceMessageUrl: voiceUrl,
        voiceDuration: duration,
        readBy: {
          [currentUser?.uid]: true, // Sender has read the message
          [otherUserId]: isReceiverInChat, // Receiver's read status based on if they're in chat
        },
      };

      // Add voice message to Firebase Realtime Database
      await database().ref(`chats/${chatRoomId}/messages`).push(messageData);

      // Cloud Function will send notification upon message creation

      // Scroll to bottom after sending voice message
      requestAnimationFrame(() => {
        setTimeout(() => {
          if (flatListRef?.current) {
            try {
              flatListRef.current?.scrollToEnd({ animated: true });
            } catch (error) {
              console.log('Voice message scroll error:', error);
            }
          }
        }, 50);
      });
    } catch (error) {
      console.error('Error sending voice message:', error);
      dispatch(setError('Failed to send voice message. Please try again.'));

      // More specific error messages
      if (error.message && error.message.includes('storage')) {
        Alert.alert(
          'Upload Error',
          'Failed to upload voice message. Please check your internet connection.',
        );
      } else if (error.message && error.message.includes('permission')) {
        Alert.alert(
          'Permission Error',
          'You do not have permission to send voice messages.',
        );
      } else {
        Alert.alert('Error', 'Failed to send voice message. Please try again.');
      }
    }
  };

  return (
    <GlobalView backgroundColor={colors.newPrimary}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 50 : 0}
      >
        <ChatHeader
          // backgroundColor={colors.newPrimary}
          // noTopPadding
          isback
          onPressBack={() => navigation.goBack()}
          noHi
          title={otherUser?.name || 'Chat'}
          isImage={otherUser?.profileImage || null}
        />
        {initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.theme} />
            <Text style={styles.loadingText}>Loading chat messages...</Text>
          </View>
        ) : (
          <>
            <FlatList
              ref={flatListRef}
              style={styles.flatListStyle}
              contentContainerStyle={[
                styles.flatListContent,
                messages?.length === 0 && styles.emptyFlatListContent,
              ]}
              data={messages}
              renderItem={({ item, index }) => (
                <ChatComp
                  item={{
                    ...item,
                    id: item.senderId === currentUser?.uid ? 1 : 2, // 1 for current user, 2 for others
                    currentUserId: currentUser?.uid, // Pass current user ID for tick status
                  }}
                />
              )}
              keyExtractor={(item, index) => item?.id || index?.toString()}
              onContentSizeChange={() => {
                // Only auto-scroll if user is at or near the bottom
                if (flatListRef?.current && messages?.length > 0) {
                  requestAnimationFrame(() => {
                    try {
                      flatListRef.current?.scrollToEnd({ animated: true });
                    } catch (error) {
                      console.log('Scroll to end error:', error);
                    }
                  });
                }
              }}
              onLayout={() => {
                // Initial scroll to bottom when layout is ready
                if (flatListRef?.current && messages?.length > 0) {
                  requestAnimationFrame(() => {
                    try {
                      flatListRef.current?.scrollToEnd({ animated: false });
                    } catch (error) {
                      console.log('Scroll to end error:', error);
                    }
                  });
                }
              }}
              showsVerticalScrollIndicator={true}
              maintainVisibleContentPosition={{
                minIndexForVisible: 0,
                autoscrollToTopThreshold: 10,
              }}
              removeClippedSubviews={false}
              initialNumToRender={20}
              maxToRenderPerBatch={10}
              windowSize={10}
            />

            <SendMessageComp
              onChangeText={text => setIsMessage(text)}
              value={isMessage}
              disabled={authLoading}
              onSendPress={() => onSendMessage()}
              onSendVoiceMessage={onSendVoiceMessage}
            />
          </>
        )}
      </KeyboardAvoidingView>
    </GlobalView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: colors.white,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.gray,
  },
  flatListStyle: {
    flex: 1,
    // backgroundColor: colors.white,
  },
  flatListContent: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  emptyFlatListContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 300,
  },
});
