import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Animated,
  Image,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
// import PostCard from '../../../components/PostCard';
// import PostsService from '../../../services/postsService';
// import { colors, heightPixel, routes } from '../../../services';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import PostsService from '../../services/postsService';
import PostCard from '../../components/PostCard';
import {
  appIcons,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../../services';
import GlobalView from '../../components/GlobalView';
import ChatHeader from '../../components/ChatHeader';

const MyPosts = ({
  //   searchQuery = '',
  selectedMood = 'All Moods',
}) => {
  const navigation = useNavigation();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastPostId, setLastPostId] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [refresh, setRefresh] = useState(false);

  const { user } = useSelector(state => state.auth);

  // Load posts when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      console.log('isUpdate in MyPosts=====>:');
      loadPosts();
      return () => {
        setLastPostId(null);
        setHasMore(true);
        // setPosts([]);
      };
    }, []),
  );

  // Filter posts based on search query and mood

  const loadPosts = async () => {
    try {
      if (refresh) {
        setRefreshing(true);
        setLastPostId(null);
        setHasMore(true);
      } else {
        setLoading(true);
      }

      const newPosts = await PostsService.getCurrentUserPosts(
        user?.uid,
        10,
        refresh ? null : lastPostId,
      );

      if (refresh) {
        setPosts(newPosts);
      } else {
        if (lastPostId !== null) {
          setPosts(prev => [...prev, ...newPosts]);
        } else {
          console.log(
            'Setting posts in MyPosts:=======>',
            JSON.stringify(newPosts[0]?.likes, null, 2),
          );
          setPosts(newPosts);
        }
        // setPosts(prev => [...prev, ...newPosts]);
      }

      if (newPosts.length < 10) {
        setHasMore(false);
      }

      if (newPosts.length > 0) {
        setLastPostId(newPosts[newPosts.length - 1].id);
      }
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    loadPosts(true);
  };

  const handleLike = async (postId, isLiked) => {
    try {
      const success = await PostsService.likePost(postId, user?.uid);
      if (success) {
        // Update local state
        setPosts(prev =>
          prev.map(post =>
            post.id === postId
              ? {
                  ...post,
                  likeCount: isLiked ? post.likeCount - 1 : post.likeCount + 1,
                }
              : post,
          ),
        );
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = post => {
    // Navigate to comments or show comment modal
    console.log('Comment on post:', post.id);
  };

  const handleReport = async (postId, reason) => {
    try {
      const success = await PostsService.reportPost(postId, user?.uid, reason);
      if (success) {
        Alert.alert(
          'Reported',
          "Thank you for your feedback. We'll review this post.",
        );
      }
    } catch (error) {
      console.error('Error reporting post:', error);
      Alert.alert('Error', 'Failed to report post. Please try again.');
    }
  };

  const renderPost = ({ item }) => (
    <PostCard
      noDots={true}
      post={item}
      // onLike={handleLike}
      onComment={handleComment}
      onReport={handleReport}
    />
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={colors.theme} />
        <Text style={styles.footerText}>Loading posts...</Text>
      </View>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No Posts Yet</Text>
        <Text style={styles.emptySubtitle}>
          Be the first to share your story with the community!
        </Text>
      </View>
    );
  };

  // if (loading && posts.length === 0) {
  //   return (
  //     <View style={styles.loadingContainer}>
  //       <ActivityIndicator size="large" color={colors.theme} />
  //       <Text style={styles.loadingText}>Loading posts...</Text>
  //     </View>
  //   );
  // }

  return (
    <GlobalView style={styles.container}>
      {/* <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={styles.title}>My Posts</Text>
        <Image
          source={appIcons.Glowup}
          style={{
            marginLeft: widthPixel(8),
            width: widthPixel(30),
            height: heightPixel(30),
          }}
        />
      </View> */}
      <ChatHeader
        title={'My Posts'}
        noHi
        // noTopPadding
        isback
        onPressBack={() => navigation.goBack()}
      />
      <Animated.FlatList
        // ListHeaderComponent={ListHeaderComponent}
        data={posts}
        renderItem={renderPost}
        keyExtractor={item => item.id}
        // onScroll={Animated.event(
        //   [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        //   { useNativeDriver: true },
        // )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.theme]}
            tintColor={colors.theme}
          />
        }
        onEndReached={() => {
          if (hasMore && !loading) {
            loadPosts();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[
          styles.listContainer,
          {
            // paddingTop: 160, // 👈 push content below header
            paddingBottom: 20, // extra spacing at bottom
          },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </GlobalView>
  );
};

export default MyPosts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: colors.grey,
  },
  listContainer: {
    // backgroundColor: colors.newPrimary,
    paddingBottom: heightPixel(85),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.grey,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.grey,
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    marginLeft: 10,
    fontSize: 14,
    color: colors.black,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.black,
    textAlign: 'center',
    lineHeight: 24,
  },
  title: {
    marginTop: heightPixel(10),
    marginBottom: heightPixel(10),
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: fontPixel(19),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    textAlign: 'center',
  },
});
