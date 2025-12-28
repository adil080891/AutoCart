import { database } from './config/firebaseConfig';

class PostsService {
  /**
   * Create a new post
   * @param {Object} postData - Post data
   * @returns {Promise<string>} Post ID
   */
  static async createPost(postData) {
    try {
      const postsRef = database().ref('posts').push();
      const postId = postsRef.key;

      const post = {
        id: postId,
        ...postData,
        createdAt: database.ServerValue.TIMESTAMP,
        updatedAt: database.ServerValue.TIMESTAMP,
        likeCount: 0,
        commentCount: 0,
        isActive: true,
      };

      await postsRef.set(post);
      console.log('Post created:', postId);
      return postId;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  }

  /**
   * Get all posts (public and anonymous)
   * @param {number} limit - Number of posts to fetch
   * @param {string} lastPostId - Last post ID for pagination
   * @returns {Promise<Array>} Array of posts
   */
  static async getAllPosts(limit = 20, lastPostId = null) {
    try {
      let query = database()
        .ref('posts')
        .orderByChild('createdAt')
        .limitToLast(limit);

      if (lastPostId) {
        const lastPostRef = database().ref(`posts/${lastPostId}`);
        const lastPostSnapshot = await lastPostRef.once('value');
        const lastPost = lastPostSnapshot.val();

        if (lastPost) {
          query = query.endAt(lastPost.createdAt - 1);
        }
      }

      const snapshot = await query.once('value');
      const posts = [];

      snapshot.forEach(childSnapshot => {
        const postData = childSnapshot.val();
        if (postData && postData.isActive) {
          posts.push({
            id: childSnapshot.key,
            ...postData,
          });
        }
      });

      // Reverse to get newest first
      return posts.reverse();
    } catch (error) {
      console.error('Error getting all posts:', error);
      return [];
    }
  }

  /**
   * Get anonymous posts only
   * @param {number} limit - Number of posts to fetch
   * @param {string} lastPostId - Last post ID for pagination
   * @returns {Promise<Array>} Array of anonymous posts
   */
  static async getAnonymousPosts(limit = 20, lastPostId = null) {
    try {
      let query = database()
        .ref('posts')
        .orderByChild('isAnonymous')
        .equalTo(true)
        .limitToLast(limit);

      if (lastPostId) {
        const lastPostRef = database().ref(`posts/${lastPostId}`);
        const lastPostSnapshot = await lastPostRef.once('value');
        const lastPost = lastPostSnapshot.val();

        if (lastPost) {
          query = query.endAt(lastPost.createdAt - 1);
        }
      }

      const snapshot = await query.once('value');
      const posts = [];

      snapshot.forEach(childSnapshot => {
        const postData = childSnapshot.val();
        if (postData && postData.isActive) {
          posts.push({
            id: childSnapshot.key,
            ...postData,
          });
        }
      });

      return posts.reverse();
    } catch (error) {
      console.error('Error getting anonymous posts:', error);
      return [];
    }
  }

  /**
   * Get public posts only
   * @param {number} limit - Number of posts to fetch
   * @param {string} lastPostCreatedAt - Last post creation timestamp for pagination
   * @returns {Promise<Array>} Array of public posts
   */
  static async getPublicPosts(limit = 20, lastPostCreatedAt = null) {
    try {
      let query = database().ref('posts').orderByChild('createdAt');

      if (lastPostCreatedAt) {
        query = query.endBefore(lastPostCreatedAt);
      }

      query = query.limitToLast(limit + 50); // Fetch extra for filtering

      const snapshot = await query.once('value');
      const posts = [];

      snapshot.forEach(childSnapshot => {
        const postData = childSnapshot.val();
        // Filter out anonymous and inactive posts
        if (postData && !postData.isAnonymous && postData.isActive) {
          posts.push({
            id: childSnapshot.key,
            ...postData,
          });
        }
      });

      // Limit to requested amount and reverse (newest first)
      return posts.slice(-limit).reverse();
    } catch (error) {
      console.error('Error getting public posts:', error);
      return [];
    }
  }

  /**
   * Get current user's posts with pagination
   * @param {string} userId - Current user ID
   * @param {number} limit - Number of posts to fetch
   * @param {number} lastPostCreatedAt - Last post creation timestamp for pagination
   * @returns {Promise<Array>} Array of current user's posts
   */
  static async getCurrentUserPosts(
    userId,
    limit = 20,
    lastPostCreatedAt = null,
  ) {
    try {
      let query = database().ref('posts').orderByChild('createdAt');

      if (lastPostCreatedAt) {
        query = query.endBefore(lastPostCreatedAt);
      }

      query = query.limitToLast(limit + 50); // Fetch extra for filtering

      const snapshot = await query.once('value');
      const posts = [];

      snapshot.forEach(childSnapshot => {
        const postData = childSnapshot.val();
        // Filter for current user's active posts
        if (postData && postData.authorId === userId && postData.isActive) {
          posts.push({
            id: childSnapshot.key,
            ...postData,
          });
        }
      });

      // Limit to requested amount and reverse (newest first)
      return posts.slice(-limit).reverse();
    } catch (error) {
      console.error('Error getting current user posts:', error);
      return [];
    }
  }

  /**
   * Get posts by user
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of user's posts
   */
  static async getUserPosts(userId) {
    try {
      const postsRef = database().ref('posts');
      const snapshot = await postsRef
        .orderByChild('authorId')
        .equalTo(userId)
        .once('value');

      const posts = [];
      snapshot.forEach(childSnapshot => {
        const postData = childSnapshot.val();
        if (postData && postData.isActive) {
          posts.push({
            id: childSnapshot.key,
            ...postData,
          });
        }
      });

      // Sort by creation date (newest first)
      posts.sort((a, b) => b.createdAt - a.createdAt);
      return posts;
    } catch (error) {
      console.error('Error getting user posts:', error);
      return [];
    }
  }

  /**
   * Like a post
   * @param {string} postId - Post ID
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success status
   */
  static async likePost(postId, userId) {
    console.log('Liking post:', postId, 'by user:', userId);
    try {
      const likeRef = database().ref(`posts/${postId}/likedBy/${userId}`);
      const likeSnapshot = await likeRef.once('value');
      const isCurrentlyLiked = likeSnapshot.exists();

      console.log('Current like status:', isCurrentlyLiked);

      if (isCurrentlyLiked) {
        // Unlike the post
        console.log('Unliking post...');
        await likeRef.remove();
        console.log('Like removed from likedBy');

        // Update the like count
        const updateResult = await database()
          .ref(`posts/${postId}/likeCount`)
          .transaction(current => {
            console.log('Current likeCount before unlike:', current);
            const newCount = Math.max((current || 0) - 1, 0);
            console.log('New likeCount after unlike:', newCount);
            return newCount;
          });
        console.log('Unlike transaction completed:', updateResult.committed);
      } else {
        // Like the post
        console.log('Liking post...');
        await likeRef.set(true);
        console.log('Like added to likedBy');

        // Update the like count
        const updateResult = await database()
          .ref(`posts/${postId}/likeCount`)
          .transaction(current => {
            console.log('Current likeCount before like:', current);
            const newCount = (current || 0) + 1;
            console.log('New likeCount after like:', newCount);
            return newCount;
          });
        console.log('Like transaction completed:', updateResult.committed);
      }

      return true;
    } catch (error) {
      console.error('Error liking post:', error);
      return false;
    }
  }

  /**
   * Check if user has liked a post
   * @param {string} postId - Post ID
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} True if liked
   */
  static async isPostLiked(postId, userId) {
    try {
      const likeRef = database().ref(`posts/${postId}/likedBy/${userId}`);
      const snapshot = await likeRef.once('value');
      return snapshot.exists();
    } catch (error) {
      console.error('Error checking if post is liked:', error);
      return false;
    }
  }

  /**
   * Add comment to a post
   * @param {string} postId - Post ID
   * @param {string} userId - User ID
   * @param {string} userName - User name
   * @param {string} comment - Comment text
   * @returns {Promise<string>} Comment ID
   */
  static async addComment(postId, userId, userName, comment, photoURL) {
    try {
      const commentRef = database().ref(`posts/${postId}/comments`).push();
      const commentId = commentRef.key;

      const commentData = {
        id: commentId,
        postId,
        userId,
        userName,
        photoURL,
        comment: comment.trim(),
        createdAt: database.ServerValue.TIMESTAMP,
      };

      await commentRef.set(commentData);

      // Update comment count
      await database()
        .ref(`posts/${postId}`)
        .child('commentCount')
        .transaction(current => (current || 0) + 1);

      console.log('Comment added:', commentId);
      return commentId;
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  }

  /**
   * Get comments for a post
   * @param {string} postId - Post ID
   * @returns {Promise<Array>} Array of comments
   */
  static async getPostComments(postId) {
    try {
      const commentsRef = database().ref(`posts/${postId}/comments`);
      const snapshot = await commentsRef
        .orderByChild('createdAt')
        .once('value');

      const comments = [];
      snapshot.forEach(childSnapshot => {
        const commentData = childSnapshot.val();
        if (commentData) {
          comments.push({
            id: childSnapshot.key,
            ...commentData,
          });
        }
      });

      return comments;
    } catch (error) {
      console.error('Error getting post comments:', error);
      return [];
    }
  }

  /**
   * Delete a post
   * @param {string} postId - Post ID
   * @param {string} userId - User ID (for authorization)
   * @returns {Promise<boolean>} Success status
   */
  static async deletePost(postId, userId) {
    try {
      const postRef = database().ref(`posts/${postId}`);
      const postSnapshot = await postRef.once('value');
      const postData = postSnapshot.val();

      if (postData && postData.authorId === userId) {
        await postRef.remove();
        console.log('Post deleted:', postId);
        return true;
      } else {
        console.log('Unauthorized to delete post');
        return false;
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      return false;
    }
  }

  /**
   * Report a post
   * @param {string} postId - Post ID
   * @param {string} userId - User ID
   * @param {string} reason - Report reason
   * @returns {Promise<boolean>} Success status
   */
  static async reportPost(postId, userId, reason) {
    try {
      const reportRef = database().ref(`reports/${postId}`).push();
      const reportData = {
        postId,
        userId,
        reason,
        createdAt: database.ServerValue.TIMESTAMP,
      };

      await reportRef.set(reportData);
      console.log('Post reported:', postId);
      return true;
    } catch (error) {
      console.error('Error reporting post:', error);
      return false;
    }
  }
}

export default PostsService;
