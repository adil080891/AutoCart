import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share,
} from 'react-native';
import {
  appIcons,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';
import PostsService from '../services/postsService';
import CommentModal from './CommentModal';
import { useSelector } from 'react-redux';
import moment from 'moment';

const PostCard = ({
  post,
  onLike,
  onComment,
  onReport,
  noUserDetail,
  noDots,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post?.likeCount || 0);
  const [commentCount, setCommentCount] = useState(post.commentCount || 0);
  const [showCommentModal, setShowCommentModal] = useState(false);

  const { user } = useSelector(state => state.auth);

  // Check if user has liked the post when component mounts
  useEffect(() => {
    if (user && post.id) {
      PostsService.isPostLiked(post.id, user.uid)
        .then(liked => {
          setIsLiked(liked);
        })
        .catch(error => {
          console.error('Error checking if post is liked:', error);
        });
    }
  }, [user, post.id]);

  // Update comment count when modal closes (in case new comment was added)
  const handleCommentModalClose = () => {
    setShowCommentModal(false);
    // Refresh comment count
    PostsService.getPostComments(post.id)
      .then(comments => {
        setCommentCount(comments.length);
      })
      .catch(error => {
        console.error('Error refreshing comment count:', error);
      });
  };

  const handleLike = async () => {
    if (!user) return;

    try {
      const success = await PostsService.likePost(post.id, user.uid);
      if (success) {
        setLikeCount(prev => (isLiked ? prev - 1 : prev + 1));
        setIsLiked(!isLiked);
        onLike?.(post.id, !isLiked);
      }
    } catch (error) {
      console.error('Error liking post:', error);
      Alert.alert('Error', 'Failed to like post. Please try again.');
    }
  };

  const handleComment = () => {
    setShowCommentModal(true);
    onComment?.(post);
  };

  const handleShare = async () => {
    try {
      const shareContent = {
        message: `Check out this post: ${post.content}`,
        title: 'HeartBroken Post',
        url: post.imageUrl || undefined,
      };

      const result = await Share.share(shareContent);

      if (result.action === Share.sharedAction) {
        console.log('Post shared successfully');
      }
    } catch (error) {
      console.error('Error sharing post:', error);
      Alert.alert('Error', 'Failed to share post. Please try again.');
    }
  };

  const handleReport = () => {
    Alert.alert('Report Post', 'Why are you reporting this post?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Inappropriate', onPress: () => reportPost('inappropriate') },
      { text: 'Spam', onPress: () => reportPost('spam') },
      { text: 'Other', onPress: () => reportPost('other') },
    ]);
  };

  const reportPost = async reason => {
    if (!user) return;

    try {
      const success = await PostsService.reportPost(post.id, user.uid, reason);
      if (success) {
        Alert.alert(
          'Reported',
          "Thank you for your feedback. We'll review this post.",
        );
        onReport?.(post.id, reason);
      }
    } catch (error) {
      console.error('Error reporting post:', error);
      Alert.alert('Error', 'Failed to report post. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          {!noUserDetail && (
            <View style={styles.authorInfo}>
              <View style={styles.avatar}>
                {post.authorPic ? (
                  <Image
                    resizeMode="cover"
                    source={{ uri: post.authorPic }}
                    style={styles.avatarImage}
                  />
                ) : (
                  <Text style={styles.avatarText}>
                    {post.isAnonymous
                      ? '👤'
                      : post.authorName?.charAt(0)?.toUpperCase() || 'U'}
                  </Text>
                )}
              </View>
              <View style={styles.authorDetails}>
                <Text style={styles.authorName}>
                  {post.isAnonymous ? 'Anonymous' : post.authorName || 'User'}
                  {post.mood && (
                    <Text
                      style={[
                        styles.authorName,
                        { fontSize: fontPixel(14), color: colors.theme },
                      ]}
                    >
                      {' is feeling ' + post.mood}
                    </Text>
                  )}
                </Text>

                <Text style={styles.timestamp}>
                  {moment(post.createdAt).fromNow()}
                </Text>
              </View>
            </View>
          )}
        </View>

        {!noUserDetail && !noDots && (
          <TouchableOpacity onPress={handleReport} style={styles.moreButton}>
            <Text style={styles.moreIcon}>⋯</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Content */}

      {post.imageUrl && (
        <Image source={{ uri: post.imageUrl }} style={styles.image} />
      )}
      {post.content && <Text style={styles.content}>{post.content}</Text>}

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <View
            style={{
              marginRight: widthPixel(20),
              flexDirection: 'row',
              alignItems: 'center',
              alignSelf: 'center',
              // backgroundColor: 'blue',
              justifyContent: 'center',
            }}
          >
            <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
              <Image
                source={isLiked ? appIcons.heartSelect : appIcons.heartUnselect}
                style={{
                  // backgroundColor: 'red',
                  width: widthPixel(30),
                  height: heightPixel(30),
                  // tintColor: 'red',
                  // backgroundColor: 'white',
                }}
              />
              {/* <Text style={[styles.actionIcon, isLiked && styles.likedIcon]}>
              {isLiked ? '❤️' : '🤍'}
            </Text> */}
            </TouchableOpacity>
            {likeCount > 0 && (
              <Text
                style={{
                  fontSize: fontPixel(14),
                  fontFamily: fontFamily.appTextMedium,
                  color: colors.black,
                }}
              >
                {likeCount}
              </Text>
            )}
          </View>
          <View
            style={{
              marginRight: widthPixel(20),
              flexDirection: 'row',
              alignItems: 'center',
              alignSelf: 'center',
              // backgroundColor: 'blue',
              justifyContent: 'center',
            }}
          >
            <View>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleComment}
              >
                <Text style={styles.actionIcon}>💬</Text>
              </TouchableOpacity>
            </View>
            {commentCount > 0 && (
              <Text
                style={{
                  fontSize: fontPixel(14),
                  fontFamily: fontFamily.appTextMedium,
                  color: colors.black,
                }}
              >
                {commentCount}
              </Text>
            )}
          </View>

          {/* <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <Text style={styles.actionIcon}>📤</Text>
          </TouchableOpacity> */}
        </View>

        {/* <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveIcon}>🔖</Text>
        </TouchableOpacity> */}
      </View>

      {/* Likes Count */}
      {/* {likeCount > 0 && (
        <View style={styles.likesContainer}>
          <Text style={styles.likesText}>
            {likeCount} {likeCount === 1 ? 'like' : 'likes'}
          </Text>
        </View>
      )} */}

      {/* Comments Preview */}
      {/* {commentCount > 0 && (
        <TouchableOpacity
          style={styles.commentsPreview}
          onPress={handleComment}
        >
          <Text style={styles.commentsText}>
            View all {commentCount}{' '}
            {commentCount === 1 ? 'comment' : 'comments'}
          </Text>
        </TouchableOpacity>
      )} */}

      {/* Comment Modal */}
      <CommentModal
        visible={showCommentModal}
        onClose={handleCommentModalClose}
        post={post}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: colors.white,
    marginBottom: heightPixel(10),
    borderRadius: widthPixel(8),
    shadowColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: widthPixel(15),
    paddingBottom: heightPixel(5),
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    // backgroundColor: 'red',
  },
  avatar: {
    width: widthPixel(40),
    height: widthPixel(40),
    borderRadius: widthPixel(20),
    backgroundColor: colors.theme,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: widthPixel(10),
  },
  avatarText: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextBold,
    color: colors.white,
  },
  authorDetails: {
    // backgroundColor: 'red',
    // flex: 1,
  },
  authorName: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(2),
  },
  timestamp: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
  },
  moreButton: {
    padding: widthPixel(5),
  },
  moreIcon: {
    fontSize: fontPixel(20),
    color: colors.gray,
  },
  title: {
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    paddingHorizontal: widthPixel(15),
    paddingTop: heightPixel(10),
    paddingBottom: heightPixel(5),
  },
  content: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextMedium,
    color: colors.black,
    lineHeight: fontPixel(24),
    paddingHorizontal: widthPixel(15),
    paddingBottom: heightPixel(10),
  },
  image: {
    width: '100%',
    height: heightPixel(400),
    resizeMode: 'stretch',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: widthPixel(15),
    paddingBottom: heightPixel(10),
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: widthPixel(5),
    // padding: widthPixel(5),
  },
  actionIcon: {
    fontSize: fontPixel(24),
  },
  likedIcon: {
    // Add any special styling for liked state
  },
  saveButton: {
    padding: widthPixel(5),
  },
  saveIcon: {
    fontSize: fontPixel(24),
  },
  likesContainer: {
    paddingHorizontal: widthPixel(15),
    paddingBottom: heightPixel(5),
  },
  likesText: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
  },
  commentsPreview: {
    paddingHorizontal: widthPixel(15),
    paddingBottom: heightPixel(5),
  },
  commentsText: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
  },
  avatarImage: {
    width: widthPixel(40),
    height: widthPixel(40),
    borderRadius: widthPixel(20),
  },
});

export default PostCard;
