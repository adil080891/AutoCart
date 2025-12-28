import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { auth, database } from '../../../services/config/firebaseConfig';
import {
  setUsers,
  setLoading,
  setError,
  clearError,
  setSelectedUser,
} from '../../../redux/Slices/contactsSlice';
import {
  appIcons,
  appImages,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../../../services';
import GlobalView from '../../../components/GlobalView';
import ChatHeader from '../../../components/ChatHeader';

const ContactScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector(state => state?.contacts);
  const { user: currentUser } = useSelector(state => state.auth);
  const [searchQuery, setSearchQuery] = useState('');
  const [usersWithMessages, setUsersWithMessages] = useState([]);
  const listenersRef = useRef([]);

  // Function to get tick color based on read status
  const getTickColor = user => {
    if (!user?.lastMessageReadBy) return '#999'; // Gray for sent

    const isReadByReceiver = user?.lastMessageReadBy[user?.uid];
    return isReadByReceiver ? '#4FC3F7' : '#999'; // Blue if read, gray if delivered
  };

  // Function to get tick symbol based on read status
  const getTickSymbol = user => {
    if (!user?.lastMessageReadBy) return '✓'; // Single tick for sent

    const isReadByReceiver = user?.lastMessageReadBy[user?.uid];
    return isReadByReceiver ? '✓✓' : '✓✓'; // Double tick for both delivered and read
  };

  // Function to format time for display
  const formatTime = timestamp => {
    if (!timestamp) return '';

    const messageTime = moment(timestamp);
    const today = moment().startOf('day');
    const yesterday = moment().subtract(1, 'day').startOf('day');
    const lastWeek = moment().subtract(7, 'days').startOf('day');

    if (messageTime.isSame(today, 'day')) {
      return messageTime.format('HH:mm'); // Today - show time only
    } else if (messageTime.isSame(yesterday, 'day')) {
      return 'Yesterday'; // Yesterday
    } else if (messageTime.isAfter(lastWeek)) {
      return messageTime.format('ddd'); // Day name (Mon, Tue, etc.)
    } else {
      return messageTime.format('DD/MM'); // Date only
    }
  };

  useEffect(() => {
    fetchUsers();

    // Cleanup listeners on unmount
    return () => {
      listenersRef?.current?.forEach(unsubscribe => {
        if (unsubscribe) unsubscribe();
      });
      listenersRef.current = [];
    };
  }, []);

  // Refresh data when returning from chat screen
  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     // Refresh users data when returning to contact screen
  //     fetchUsers();
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  // Track user presence - set user as not in chat when in ContactScreen
  useEffect(() => {
    if (currentUser) {
      const presenceRef = database().ref(`presence/${currentUser.uid}`);
      presenceRef.set({
        isInChat: false,
        lastSeen: database.ServerValue.TIMESTAMP,
      });

      // Cleanup on unmount
      return () => {
        presenceRef.remove();
      };
    }
  }, [currentUser]);

  // const fetchUsers = async () => {
  //   try {
  //     dispatch(setLoading(true));
  //     dispatch(clearError());

  //     // First, get all matches for the current user
  //     const matchesRef = database().ref(`matches/${currentUser?.uid}`);
  //     const matchesSnapshot = await matchesRef.once('value');

  //     if (!matchesSnapshot.exists()) {
  //       console.log('No matches found for user');
  //       setUsersWithMessages([]);
  //       dispatch(setLoading(false));
  //       return;
  //     }

  //     const matches = matchesSnapshot.val();
  //     const matchedUserIds = Object.keys(matches).map(matchId => {
  //       const match = matches[matchId];
  //       // Return the other user's ID (not the current user)
  //       return match.userId1 === currentUser?.uid
  //         ? match.userId2
  //         : match.userId1;
  //     });

  //     console.log('Matched user IDs:', matchedUserIds);

  //     // Now get only the matched users' data
  //     const usersRef = database().ref('users');
  //     const usersSnapshot = await usersRef.once('value');
  //     const usersData = [];

  //     usersSnapshot.forEach(childSnapshot => {
  //       const userData = childSnapshot.val();
  //       // Only include users who are matched with current user
  //       if (matchedUserIds.includes(userData?.uid)) {
  //         usersData.push({
  //           id: childSnapshot.key,
  //           ...userData,
  //           lastMessage: null,
  //           lastMessageTime: null,
  //           unreadCount: 0,
  //         });
  //       }
  //     });

  //     // Set up real-time listeners for each user's chat
  //     const usersWithListeners = usersData.map(user => {
  //       const chatRoomId = [currentUser?.uid, user?.uid].sort().join('_');
  //       const messagesRef = database().ref(`chats/${chatRoomId}/messages`);

  //       // Set up real-time listener for messages
  //       const unsubscribe = messagesRef
  //         .orderByChild('timestamp')
  //         .on('value', async snapshot => {
  //           let lastMessage = null;
  //           let lastMessageTime = null;
  //           let lastMessageTimestamp = 0;
  //           let lastMessageSenderId = null;
  //           let lastMessageReadBy = null;
  //           let unreadCount = 0;
  //           const messages = [];

  //           snapshot.forEach(messageSnapshot => {
  //             const messageData = messageSnapshot.val();
  //             if (messageData) {
  //               messages.push(messageData);
  //             }
  //           });

  //           // Get the last message
  //           if (messages.length > 0) {
  //             const lastMsg = messages[messages.length - 1];
  //             lastMessage = lastMsg?.message;
  //             lastMessageTime = lastMsg?.time;
  //             lastMessageTimestamp = lastMsg?.timestamp || 0;
  //             lastMessageSenderId = lastMsg?.senderId;
  //             lastMessageReadBy = lastMsg?.readBy;
  //           }

  //           // Count unread messages (messages not sent by current user and not read by current user)
  //           // Only count messages that don't have readBy field for current user
  //           unreadCount = messages.filter(
  //             msg =>
  //               msg?.senderId !== currentUser?.uid &&
  //               (!msg?.readBy || !msg?.readBy[currentUser?.uid]),
  //           ).length;

  //           // Update user data in real-time
  //           setUsersWithMessages(prevUsers => {
  //             const updatedUsers = prevUsers.map(u =>
  //               u?.uid === user?.uid
  //                 ? {
  //                     ...u,
  //                     lastMessage,
  //                     lastMessageTime,
  //                     unreadCount,
  //                     lastMessageTimestamp,
  //                     lastMessageSenderId,
  //                     lastMessageReadBy,
  //                   }
  //                 : u,
  //             );

  //             // Sort users by last message timestamp (most recent first)
  //             return updatedUsers.sort((a, b) => {
  //               const timestampA = a?.lastMessageTimestamp || 0;
  //               const timestampB = b?.lastMessageTimestamp || 0;
  //               return timestampB - timestampA; // Descending order (newest first)
  //             });
  //           });
  //         });

  //       // Store listener reference for cleanup
  //       listenersRef.current.push(unsubscribe);

  //       return user;
  //     });

  //     // Sort initial users by last message timestamp (most recent first)
  //     const sortedUsers = usersWithListeners.sort((a, b) => {
  //       const timestampA = a?.lastMessageTimestamp || 0;
  //       const timestampB = b?.lastMessageTimestamp || 0;
  //       return timestampB - timestampA; // Descending order (newest first)
  //     });

  //     setUsersWithMessages(sortedUsers);
  //     dispatch(setUsers(sortedUsers));
  //   } catch (error) {
  //     console.error('Error fetching users:', error);
  //     dispatch(setError('Failed to fetch users. Please try again.'));
  //   } finally {
  //     dispatch(setLoading(false));
  //   }
  // };

  const fetchUsers = async () => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());

      // Fetch all matches
      const matchesRef = database().ref('matches');
      const matchesSnapshot = await matchesRef.once('value');

      if (!matchesSnapshot.exists()) {
        console.log('No matches found for user');
        setUsersWithMessages([]);
        dispatch(setLoading(false));
        return;
      }

      const matches = matchesSnapshot.val();

      // Filter matches where current user is userId1 or userId2
      const matchedUserIds = Object.values(matches)
        .filter(
          match =>
            match.userId1 === currentUser?.uid ||
            match.userId2 === currentUser?.uid,
        )
        .map(match =>
          match.userId1 === currentUser?.uid ? match.userId2 : match.userId1,
        );

      console.log('Matched user IDs:', matchedUserIds);

      // Fetch all users
      const usersRef = database().ref('users');
      const usersSnapshot = await usersRef.once('value');
      const usersData = [];

      usersSnapshot?.forEach(childSnapshot => {
        const userData = childSnapshot.val();
        // Only include users who are matched with current user
        if (matchedUserIds.includes(userData?.uid)) {
          usersData.push({
            id: childSnapshot.key,
            ...userData,
            lastMessage: null,
            lastMessageTime: null,
            unreadCount: 0,
            lastMessageTimestamp: 0,
            lastMessageSenderId: null,
            lastMessageReadBy: null,
          });
        }
      });

      // Set up real-time listeners for each matched user
      const usersWithListeners = usersData.map(user => {
        const chatRoomId = [currentUser?.uid, user?.uid].sort().join('_');
        const messagesRef = database().ref(`chats/${chatRoomId}/messages`);

        const unsubscribe = messagesRef
          .orderByChild('timestamp')
          .on('value', snapshot => {
            let lastMessage = null;
            let lastMessageTime = null;
            let lastMessageTimestamp = 0;
            let lastMessageSenderId = null;
            let lastMessageReadBy = null;
            let unreadCount = 0;
            const messages = [];
            if (snapshot?.exists()) {
              snapshot?.forEach(messageSnapshot => {
                const messageData = messageSnapshot.val();
                if (messageData) messages.push(messageData);
              });
            }

            if (messages.length > 0) {
              const lastMsg = messages[messages.length - 1];
              lastMessage = lastMsg?.message;
              lastMessageTime = lastMsg?.time;
              lastMessageTimestamp = lastMsg?.timestamp || 0;
              lastMessageSenderId = lastMsg?.senderId;
              lastMessageReadBy = lastMsg?.readBy;
            }

            // Count unread messages
            unreadCount = messages.filter(
              msg =>
                msg?.senderId !== currentUser?.uid &&
                (!msg?.readBy || !msg?.readBy[currentUser?.uid]),
            ).length;

            // Update user in state
            setUsersWithMessages(prevUsers => {
              const updatedUsers = prevUsers.map(u =>
                u?.uid === user?.uid
                  ? {
                      ...u,
                      lastMessage,
                      lastMessageTime,
                      lastMessageTimestamp,
                      lastMessageSenderId,
                      lastMessageReadBy,
                      unreadCount,
                    }
                  : u,
              );

              return updatedUsers.sort((a, b) => {
                const timestampA = a?.lastMessageTimestamp || 0;
                const timestampB = b?.lastMessageTimestamp || 0;
                return timestampB - timestampA;
              });
            });
          });

        listenersRef.current.push(unsubscribe);

        return user;
      });

      // Sort initially by last message timestamp
      const sortedUsers = usersWithListeners.sort((a, b) => {
        const timestampA = a?.lastMessageTimestamp || 0;
        const timestampB = b?.lastMessageTimestamp || 0;
        return timestampB - timestampA;
      });

      setUsersWithMessages(sortedUsers);
      dispatch(setUsers(sortedUsers));
    } catch (error) {
      console.error('Error fetching users:', error);
      dispatch(setError('Failed to fetch users. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleUserSelect = async user => {
    // Create a unique chat room ID based on user IDs
    const chatRoomId = [currentUser?.uid, user?.uid].sort().join('_');

    // Set selected user in Redux
    dispatch(setSelectedUser(user));

    // Navigate to chat screen with the chat room ID
    navigation.navigate('chatScreen', {
      chatRoomId,
      otherUser: user,
    });
  };

  const filteredUsers =
    usersWithMessages?.filter(user =>
      user?.name?.toLowerCase().includes(searchQuery?.toLowerCase()),
    ) || [];

  const renderUser = ({ item }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() => handleUserSelect(item)}
    >
      <View style={styles.userInfo}>
        <View style={styles.avatarContainer}>
          {item?.profileImageUrl ? (
            <Image
              source={{ uri: item?.profileImageUrl }}
              style={{
                width: widthPixel(50),
                height: widthPixel(50),
                borderRadius: widthPixel(25),
              }}
            />
          ) : (
            <Text style={styles.avatarText}>
              {item?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          )}
          {(item?.unreadCount || 0) > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>
                {(item?.unreadCount || 0) > 99 ? '99+' : item?.unreadCount}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{item?.name || 'Unknown User'}</Text>
          {item?.lastMessage ? (
            <View style={styles.lastMessageContainer}>
              <Text style={styles.lastMessage} numberOfLines={2}>
                {item?.lastMessage}
              </Text>
              {item?.lastMessageSenderId === currentUser?.uid && (
                <Text style={[styles.tickIcon, { color: getTickColor(item) }]}>
                  {getTickSymbol(item)}
                </Text>
              )}
            </View>
          ) : (
            <Text style={styles.noMessage}>No messages yet</Text>
          )}
        </View>
      </View>
      {item?.lastMessage && (
        <View style={styles.timeContainer}>
          {item?.lastMessageTimestamp && (
            <Text style={styles.lastMessageTime}>
              {formatTime(item?.lastMessageTimestamp)}
            </Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <GlobalView>
        <ChatHeader
          // backgroundColor={colors.newPrimary}
          // noTopPadding
          isback
          onPressBack={() => navigation.goBack()}
          noHi
          title="Chats"
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.theme} />
          <Text style={styles.loadingText}>Loading matches...</Text>
        </View>
      </GlobalView>
    );
  }

  return (
    <GlobalView backgroundColor={colors.newPrimary}>
      <ChatHeader
        // backgroundColor={colors.newPrimary}
        // noTopPadding
        isback
        onPressBack={() => navigation.goBack()}
        noHi
        title="Chats"
      />

      <View style={styles.container}>
        <FlatList
          style={{ flex: 1 }}
          data={filteredUsers}
          renderItem={renderUser}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No matched users to chat with
              </Text>
              <Text style={styles.emptySubtext}>
                Complete your profile and answer questions to find matches!
              </Text>
            </View>
          }
        />
      </View>
    </GlobalView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: colors.white,
  },
  listContainer: {
    padding: widthPixel(20),
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(15),
    marginBottom: heightPixel(10),
    borderBottomWidth: 0.5,
    borderBottomColor: colors.black,
    // backgroundColor: colors.white,
    // borderRadius: 10,
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.1,
    // shadowRadius: 3.84,
    // elevation: 5,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: widthPixel(50),
    height: widthPixel(50),
    borderRadius: widthPixel(25),
    backgroundColor: colors.theme,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: widthPixel(15),
    position: 'relative',
  },
  avatarText: {
    color: colors.white,
    fontSize: fontPixel(20),
    fontFamily: fontFamily.appTextSemiBold,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(5),
  },
  lastMessage: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextRegular,
    color: colors.gray,
    lineHeight: fontPixel(18),
  },
  noMessage: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextRegular,
    color: colors.lightGray,
    fontStyle: 'italic',
  },
  timeContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  lastMessageTime: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextRegular,
    color: colors.gray,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: heightPixel(10),
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextRegular,
    color: colors.gray,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: heightPixel(50),
  },
  emptyText: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextRegular,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: heightPixel(8),
  },
  emptySubtext: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextRegular,
    color: colors.gray,
    textAlign: 'center',
    opacity: 0.7,
  },
  unreadBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: colors.red || '#FF3B30',
    borderRadius: widthPixel(10),
    minWidth: widthPixel(20),
    height: widthPixel(20),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  unreadText: {
    color: colors.white,
    fontSize: fontPixel(10),
    fontFamily: fontFamily.appTextSemiBold,
    textAlign: 'center',
  },
  lastMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  tickIcon: {
    fontSize: fontPixel(12),
    fontWeight: 'bold',
    marginLeft: widthPixel(5),
  },
});

export default ContactScreen;
