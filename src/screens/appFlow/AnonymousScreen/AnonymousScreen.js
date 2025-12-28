import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Animated,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import PostCard from '../../../components/PostCard';
import { heightPixel, colors } from '../../../services';
import PostsService from '../../../services/postsService';
import { tabBarTranslateY } from '../../../services/navigation/tabFlow';

const AnonymousScreen = ({
  searchQuery = '',
  selectedMood = 'All Moods',
  scrollY,
  ListHeaderComponent,
}) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastPostId, setLastPostId] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const { user } = useSelector(state => state.auth);

  // Track scroll direction
  const scrollDirection = useRef(new Animated.Value(0)).current;
  const lastScrollY = useRef(0);

  useEffect(() => {
    loadPosts();
  }, []);

  // Filter posts based on search query and mood
  const filteredPosts = posts.filter(post => {
    const matchesSearch =
      !searchQuery ||
      post.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesMood =
      selectedMood === 'All Moods' ||
      post.mood?.toLowerCase() === selectedMood.toLowerCase();

    return matchesSearch && matchesMood;
  });

  const loadPosts = async (refresh = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
        setLastPostId(null);
        setHasMore(true);
      } else {
        setLoading(true);
      }

      const newPosts = await PostsService.getAnonymousPosts(
        10,
        refresh ? null : lastPostId,
      );

      if (refresh) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }

      if (newPosts.length < 10) {
        setHasMore(false);
      }

      if (newPosts.length > 0) {
        setLastPostId(newPosts[newPosts.length - 1].id);
      }
    } catch (error) {
      console.error('Error loading anonymous posts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Handle scroll for tab bar animation
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: true,
      listener: event => {
        const currentScrollY = event.nativeEvent.contentOffset.y;
        const scrollDiff = currentScrollY - lastScrollY.current;

        // Show/hide tab bar based on scroll direction
        if (scrollDiff > 5 && currentScrollY > 100) {
          // Scrolling down - hide tab bar
          Animated.timing(tabBarTranslateY, {
            toValue: 100, // Height of tab bar + safe area
            duration: 300,
            useNativeDriver: true,
          }).start();
        } else if (scrollDiff < -5) {
          // Scrolling up - show tab bar
          Animated.timing(tabBarTranslateY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }

        lastScrollY.current = currentScrollY;
      },
    },
  );

  const handleRefresh = () => {
    loadPosts(true);
  };

  const handleLike = async (postId, isLiked) => {
    try {
      const success = await PostsService.likePost(postId, user?.uid);
      if (success) {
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
      noUserDetail={true}
      post={item}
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
        <Text style={styles.emptyTitle}>No Anonymous Posts Yet</Text>
        <Text style={styles.emptySubtitle}>
          Be the first to share your story anonymously!
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ListHeaderComponent={ListHeaderComponent}
        data={filteredPosts}
        renderItem={renderPost}
        keyExtractor={item => item.id}
        onScroll={handleScroll}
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
          // styles.listContainer,
          {
            paddingTop: 20,
            paddingBottom: 100, // Add extra padding for tab bar
          },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AnonymousScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.gray,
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
    color: colors.gray,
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
});
