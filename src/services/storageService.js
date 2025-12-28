import storage from '@react-native-firebase/storage';

class StorageService {
  /**
   * Upload image to Firebase Storage
   * @param {string} imageUri - Local image URI
   * @param {string} path - Storage path (e.g., 'profile-images', 'streaks', 'posts')
   * @param {string} userId - User ID
   * @param {string} fileName - Optional custom file name
   * @returns {Promise<string>} Download URL
   */
  static async uploadImage(imageUri, path, userId, fileName = null) {
    try {
      const timestamp = Date.now();
      const fileExtension = imageUri.split('.').pop();
      const finalFileName = fileName || `image_${timestamp}.${fileExtension}`;
      const storagePath = `${path}/${userId}/${finalFileName}`;

      const reference = storage().ref(storagePath);
      await reference.putFile(imageUri);
      const downloadURL = await reference.getDownloadURL();

      return downloadURL;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  }

  /**
   * Upload profile image
   * @param {string} imageUri - Local image URI
   * @param {string} userId - User ID
   * @returns {Promise<string>} Download URL
   */
  static async uploadProfileImage(imageUri, userId) {
    return this.uploadImage(imageUri, 'profile-images', userId);
  }

  /**
   * Upload streak image
   * @param {string} imageUri - Local image URI
   * @param {string} userId - User ID
   * @param {string} streakId - Streak ID
   * @returns {Promise<string>} Download URL
   */
  static async uploadStreakImage(imageUri, userId, streakId) {
    const fileName = `streak_${streakId}_${Date.now()}.jpg`;
    return this.uploadImage(imageUri, 'streaks', userId, fileName);
  }

  /**
   * Upload post image
   * @param {string} imageUri - Local image URI
   * @param {string} userId - User ID
   * @param {string} postId - Post ID
   * @returns {Promise<string>} Download URL
   */
  static async uploadPostImage(imageUri, userId, postId) {
    const fileName = `post_${postId}_${Date.now()}.jpg`;
    return this.uploadImage(imageUri, 'posts', userId, fileName);
  }

  /**
   * Upload voice message
   * @param {string} audioPath - Local audio file path
   * @param {string} userId - User ID
   * @param {string} fileName - File name
   * @returns {Promise<string>} Download URL
   */
  static async uploadVoiceMessage(audioPath, userId, fileName) {
    try {
      const storagePath = `voice-messages/${userId}/${fileName}`;

      const reference = storage().ref(storagePath);
      await reference.putFile(audioPath);
      const downloadURL = await reference.getDownloadURL();

      console.log('Voice message uploaded:', downloadURL);
      return downloadURL;
    } catch (error) {
      console.error('Error uploading voice message:', error);
      throw error;
    }
  }

  /**
   * Delete image from Firebase Storage
   * @param {string} imageUrl - Full image URL
   * @returns {Promise<boolean>} Success status
   */
  static async deleteImage(imageUrl) {
    try {
      // Extract path from URL
      const url = new URL(imageUrl);
      const path = decodeURIComponent(
        url.pathname.split('/o/')[1].split('?')[0],
      );

      const storageRef = storage().ref(path);
      await storageRef.delete();

      console.log('Image deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting image:', error);
      return false;
    }
  }

  /**
   * Get image metadata
   * @param {string} imageUrl - Full image URL
   * @returns {Promise<Object>} Image metadata
   */
  static async getImageMetadata(imageUrl) {
    try {
      const url = new URL(imageUrl);
      const path = decodeURIComponent(
        url.pathname.split('/o/')[1].split('?')[0],
      );

      const storageRef = storage().ref(path);
      const metadata = await storageRef.getMetadata();

      return metadata;
    } catch (error) {
      console.error('Error getting image metadata:', error);
      return null;
    }
  }

  /**
   * Compress image before upload
   * @param {string} imageUri - Local image URI
   * @param {number} quality - Compression quality (0-1)
   * @param {number} maxWidth - Maximum width
   * @param {number} maxHeight - Maximum height
   * @returns {Promise<string>} Compressed image URI
   */
  static async compressImage(
    imageUri,
    quality = 0.8,
    maxWidth = 1000,
    maxHeight = 1000,
  ) {
    try {
      // This would typically use a library like react-native-image-resizer
      // For now, we'll return the original URI
      // In a real implementation, you would:
      // 1. Import ImageResizer from 'react-native-image-resizer'
      // 2. Use ImageResizer.createResizedImage() to compress
      // 3. Return the compressed image URI

      console.log('Image compression not implemented yet');
      return imageUri;
    } catch (error) {
      console.error('Error compressing image:', error);
      return imageUri;
    }
  }

  /**
   * Get storage usage for a user
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Storage usage info
   */
  static async getUserStorageUsage(userId) {
    try {
      // This would require listing all files for a user
      // For now, return placeholder data
      return {
        totalFiles: 0,
        totalSize: 0,
        profileImages: 0,
        streaks: 0,
        posts: 0,
      };
    } catch (error) {
      console.error('Error getting storage usage:', error);
      return {
        totalFiles: 0,
        totalSize: 0,
        profileImages: 0,
        streaks: 0,
        posts: 0,
      };
    }
  }

  /**
   * Clean up old images for a user
   * @param {string} userId - User ID
   * @param {number} daysOld - Delete images older than this many days
   * @returns {Promise<number>} Number of images deleted
   */
  static async cleanupOldImages(userId, daysOld = 30) {
    try {
      // This would require listing and filtering files by date
      // For now, return 0
      console.log('Image cleanup not implemented yet');
      return 0;
    } catch (error) {
      console.error('Error cleaning up old images:', error);
      return 0;
    }
  }
}

export default StorageService;
