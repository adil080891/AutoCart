import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  Animated,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import {
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';
import PostsService from '../services/postsService';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CommentModal = ({ visible, onClose, post }) => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  const { user } = useSelector(state => state.auth);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (visible && post) {
      loadComments();
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      fadeAnim.setValue(0);
    }
  }, [visible, post]);

  const loadComments = async () => {
    if (!post) return;

    setLoading(true);
    try {
      const postComments = await PostsService.getPostComments(post.id);
      setComments(postComments);
    } catch (error) {
      console.error('Error loading comments:', error);
      Alert.alert('Error', 'Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!comment.trim() || !user || !post) return;

    setSubmitting(true);
    try {
      await PostsService.addComment(
        post.id,
        user.uid,
        user.displayName || 'User',
        comment.trim(),
        user.photoURL || null,
      );

      setComment('');
      setReplyingTo(null);
      loadComments();
    } catch (error) {
      console.error('Error adding comment:', error);
      Alert.alert('Error', 'Failed to add comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReply = userName => {
    setReplyingTo(userName);
    setComment(`@${userName} `);
  };

  const getInitials = name => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const renderComment = ({ item, index }) => (
    <Animated.View
      style={[
        styles.commentItem,
        {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={styles.commentContent}>
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          {item.photoURL ? (
            <Image source={{ uri: item.photoURL }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {getInitials(item.userName)}
              </Text>
            </View>
          )}
        </View>

        {/* Comment Body */}
        <View style={styles.commentBody}>
          <View style={styles.commentBubble}>
            <Text style={styles.commentAuthor}>{item.userName}</Text>
            <Text style={styles.commentText}>{item.comment}</Text>
          </View>

          {/* Comment Actions */}
          <View style={styles.commentActions}>
            <Text style={styles.commentTime}>
              {moment(item.createdAt).fromNow()}
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconContainer}>
        <Text style={styles.emptyIcon}>💬</Text>
      </View>
      <Text style={styles.emptyText}>No comments yet</Text>
      <Text style={styles.emptySubtext}>Start the conversation!</Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.modalHeader}>
      <View style={styles.dragIndicator} />
      <View style={styles.headerContent}>
        <Text style={styles.headerTitle}>
          Comments {comments.length > 0 && `(${comments.length})`}
        </Text>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          {/* Header */}
          {renderHeader()}

          {/* Comments List */}
          {loading && comments.length === 0 ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.theme} />
            </View>
          ) : (
            <FlatList
              data={comments}
              renderItem={renderComment}
              keyExtractor={item => item.id}
              style={styles.commentsList}
              contentContainerStyle={[
                styles.commentsContent,
                {
                  paddingBottom: heightPixel(20),
                },
              ]}
              ListEmptyComponent={renderEmpty}
              showsVerticalScrollIndicator={false}
              refreshing={loading}
              onRefresh={loadComments}
              keyboardShouldPersistTaps="handled"
            />
          )}

          {/* Replying To Indicator */}
          {replyingTo && (
            <View style={styles.replyingToContainer}>
              <Text style={styles.replyingToText}>
                Replying to @{replyingTo}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setReplyingTo(null);
                  setComment('');
                }}
              >
                <Text style={styles.cancelReply}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Comment Input */}
          <View
            style={[
              styles.inputContainer,
              {
                paddingBottom:
                  Platform.OS === 'ios'
                    ? insets.bottom + heightPixel(8)
                    : heightPixel(12),
              },
            ]}
          >
            <View style={styles.inputWrapper}>
              {/* User Avatar */}
              <View style={styles.inputAvatarContainer}>
                {user?.photoURL ? (
                  <Image
                    source={{ uri: user.photoURL }}
                    style={styles.inputAvatar}
                  />
                ) : (
                  <View style={styles.inputAvatarPlaceholder}>
                    <Text style={styles.inputAvatarText}>
                      {getInitials(user?.displayName || 'You')}
                    </Text>
                  </View>
                )}
              </View>

              {/* Input Field */}
              <TextInput
                style={styles.commentInput}
                placeholder="Add a comment..."
                placeholderTextColor={colors.lightText}
                value={comment}
                onChangeText={setComment}
                multiline
                maxLength={500}
                editable={!submitting}
                textAlignVertical="top"
              />

              {/* Submit Button */}
              {comment.trim().length > 0 && (
                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={handleSubmitComment}
                  disabled={submitting}
                >
                  {submitting ? (
                    <ActivityIndicator size="small" color={colors.theme} />
                  ) : (
                    <Text style={styles.sendIcon}>➤</Text>
                  )}
                </TouchableOpacity>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardContainer: {
    flex: 1,
  },
  modalHeader: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: heightPixel(10),
  },
  dragIndicator: {
    width: widthPixel(40),
    height: heightPixel(4),
    backgroundColor: '#e0e0e0',
    borderRadius: widthPixel(2),
    alignSelf: 'center',
    marginTop: heightPixel(8),
    marginBottom: heightPixel(10),
  },
  headerContent: {
    paddingHorizontal: widthPixel(16),
    paddingBottom: heightPixel(8),
  },
  headerTitle: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  commentsList: {
    flex: 1,
  },
  commentsContent: {
    paddingVertical: heightPixel(12),
    flexGrow: 1,
  },
  commentItem: {
    paddingHorizontal: widthPixel(16),
    marginBottom: heightPixel(20),
  },
  commentContent: {
    flexDirection: 'row',
  },
  avatarContainer: {
    marginRight: widthPixel(12),
  },
  avatar: {
    width: widthPixel(36),
    height: widthPixel(36),
    borderRadius: widthPixel(18),
  },
  avatarPlaceholder: {
    width: widthPixel(36),
    height: widthPixel(36),
    borderRadius: widthPixel(18),
    backgroundColor: colors.theme,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextBold,
    color: colors.newPrimary,
  },
  commentBody: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: '#f8f8f8',
    borderRadius: widthPixel(18),
    paddingHorizontal: widthPixel(14),
    paddingVertical: heightPixel(10),
  },
  commentAuthor: {
    fontSize: fontPixel(13),
    fontWeight: '800',
    color: colors.newButton,
    marginBottom: heightPixel(2),
  },
  commentText: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: '#262626',
    lineHeight: fontPixel(18),
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: heightPixel(6),
    paddingHorizontal: widthPixel(14),
  },
  commentTime: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: '#8e8e8e',
    marginRight: widthPixel(16),
  },
  replyButton: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextSemiBold,
    color: '#8e8e8e',
  },
  likeButton: {
    marginLeft: 'auto',
  },
  likeIcon: {
    fontSize: fontPixel(14),
    color: '#8e8e8e',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: heightPixel(60),
  },
  emptyIconContainer: {
    width: widthPixel(80),
    height: widthPixel(80),
    borderRadius: widthPixel(40),
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: heightPixel(16),
  },
  emptyIcon: {
    fontSize: fontPixel(40),
  },
  emptyText: {
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextSemiBold,
    color: '#262626',
    marginBottom: heightPixel(4),
  },
  emptySubtext: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: '#8e8e8e',
  },
  replyingToContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(8),
    backgroundColor: '#f8f8f8',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  replyingToText: {
    fontSize: fontPixel(13),
    fontFamily: fontFamily.appTextMedium,
    color: colors.theme,
  },
  cancelReply: {
    fontSize: fontPixel(16),
    color: '#8e8e8e',
  },
  inputContainer: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingHorizontal: widthPixel(16),
    paddingTop: heightPixel(12),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#f8f8f8',
    borderRadius: widthPixel(24),
    paddingHorizontal: widthPixel(12),
    paddingVertical: heightPixel(8),
    minHeight: heightPixel(48),
  },
  inputAvatarContainer: {
    marginRight: widthPixel(10),
    alignSelf: 'flex-end',
    marginBottom: heightPixel(2),
  },
  inputAvatar: {
    width: widthPixel(32),
    height: widthPixel(32),
    borderRadius: widthPixel(16),
  },
  inputAvatarPlaceholder: {
    width: widthPixel(32),
    height: widthPixel(32),
    borderRadius: widthPixel(16),
    backgroundColor: colors.theme,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputAvatarText: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextBold,
    color: colors.white,
  },
  commentInput: {
    flex: 1,
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.black,
    maxHeight: heightPixel(100),
    minHeight: heightPixel(32),
    paddingVertical: heightPixel(6),
    paddingHorizontal: widthPixel(4),
  },
  sendButton: {
    width: widthPixel(32),
    height: widthPixel(32),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: widthPixel(4),
    alignSelf: 'flex-end',
    marginBottom: heightPixel(2),
  },
  sendIcon: {
    fontSize: fontPixel(20),
    color: colors.theme,
    fontWeight: 'bold',
  },
});

export default CommentModal;
