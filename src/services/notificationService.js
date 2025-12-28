import messaging from '@react-native-firebase/messaging';
import database from '@react-native-firebase/database';
import { Platform } from 'react-native';
import notifee, { AndroidImportance } from '@notifee/react-native';
// import { getMessaging } from '@react-native-firebase/messaging';
class NotificationService {
  /**
   * Request notification permissions
   * @returns {Promise<boolean>} Permission granted status
   */
  static async requestPermission() {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Notification permission granted');
        return true;
      } else {
        console.log('Notification permission denied');
        return false;
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }

  /**
   * Ensure Android notification channel exists for remote pushes
   */
  static async ensureAndroidChannel() {
    if (Platform.OS !== 'android') return;
    try {
      await notifee.createChannel({
        id: 'messages',
        name: 'Messages',
        importance: AndroidImportance.HIGH,
        sound: 'default',
      });
      console.log('Android notification channel ensured: messages');
    } catch (e) {
      console.error('Error creating Android notification channel:', e);
    }
  }

  /**
   * Get FCM token
   * @returns {Promise<string|null>} FCM token
   */
  static async getToken() {
    try {
      // Check if already registered
      const isRegistered = messaging().isDeviceRegisteredForRemoteMessages;
      if (!isRegistered) {
        await messaging().registerDeviceForRemoteMessages();
      }
    } catch (e) {
      console.log('Device registration status:', e.message);
    }

    try {
      // Get APNs token first (iOS requirement)
      if (Platform.OS === 'ios') {
        const apnsToken = await messaging().getAPNSToken();
        if (!apnsToken) {
          console.warn('No APNs token available');
          // Wait a bit and try again
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      const token = await messaging().getToken();
      console.log('FCM Token:', token);
      return token;
    } catch (error) {
      console.error('Error getting FCM token:', error);
      return null;
    }
  }

  /**
   * Save FCM token to database
   * @param {string} userId - User ID
   * @param {string} token - FCM token
   * @returns {Promise<boolean>} Success status
   */
  static async saveTokenToDatabase(userId, token) {
    try {
      await database().ref(`users/${userId}/fcmToken`).set(token);
      await database()
        .ref(`users/${userId}/lastTokenUpdate`)
        .set(database.ServerValue.TIMESTAMP);
      console.log('FCM token saved to database');
      return true;
    } catch (error) {
      console.error('Error saving FCM token:', error);
      return false;
    }
  }

  /**
   * Initialize notifications for a user
   * @param {string} userId - User ID
   * @returns {Promise<boolean>} Success status
   */
  static async initializeNotifications(userId) {
    try {
      // Ensure Android channel early (server payload references channelId "messages")
      await this.ensureAndroidChannel();

      // Request permission
      const hasPermission = await this.requestPermission();
      if (!hasPermission) {
        return false;
      }

      // Ensure device is registered for remote messages (required on iOS, safe on Android)
      try {
        await messaging().registerDeviceForRemoteMessages();
      } catch (e) {
        // ignore if already registered
      }

      // Auto init
      try {
        await messaging().setAutoInitEnabled(true);
      } catch (e) {}

      // Get FCM token
      const token = await this.getToken();
      if (!token) {
        return false;
      }

      // Save token to database
      const saved = await this.saveTokenToDatabase(userId, token);
      if (!saved) {
        return false;
      }

      // Listen for token refresh and persist
      messaging().onTokenRefresh(async newToken => {
        try {
          await this.saveTokenToDatabase(userId, newToken);
        } catch (e) {
          console.error('Error saving refreshed FCM token:', e);
        }
      });

      // Set up message handlers
      this.setupMessageHandlers();

      console.log('Notifications initialized successfully');
      return true;
    } catch (error) {
      console.error('Error initializing notifications:', error);
      return false;
    }
  }

  /**
   * Set up message handlers
   */
  static setupMessageHandlers() {
    // Handle background messages
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Background message received:', remoteMessage);
      // Handle background message here
    });

    // Handle foreground messages
    messaging().onMessage(async remoteMessage => {
      console.log('Foreground message received:', remoteMessage);
      try {
        // Ensure a channel exists on Android
        let channelId;
        if (Platform.OS === 'android') {
          channelId = await notifee.createChannel({
            id: 'messages',
            name: 'Messages',
            importance: AndroidImportance.HIGH,
          });
        }

        await notifee.displayNotification({
          title: remoteMessage.notification?.title || 'New Message',
          body: remoteMessage.notification?.body || 'You have a new message',
          android: Platform.OS === 'android' ? { channelId } : undefined,
          data: remoteMessage.data || {},
        });
      } catch (e) {
        console.error('Error displaying foreground notification:', e);
      }
    });

    // Handle notification tap
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Notification opened app:', remoteMessage);
      // Handle notification tap here
      this.handleNotificationTap(remoteMessage);
    });

    // Handle notification tap when app is completely closed
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification opened app from closed state:',
            remoteMessage,
          );
          this.handleNotificationTap(remoteMessage);
        }
      });
  }

  /**
   * Handle notification tap
   * @param {Object} remoteMessage - Remote message object
   */
  static handleNotificationTap(remoteMessage) {
    const data = remoteMessage.data;

    if (data?.type === 'chat') {
      // Navigate to chat screen
      console.log('Navigate to chat:', data.chatRoomId);
    } else if (data?.type === 'match') {
      // Navigate to matches screen
      console.log('Navigate to matches');
    } else if (data?.type === 'post') {
      // Navigate to community screen
      console.log('Navigate to community');
    }
  }

  /**
   * Send notification to a user
   * @param {string} userId - Target user ID
   * @param {Object} notification - Notification data
   * @returns {Promise<boolean>} Success status
   */
  static async sendNotification() {
    console.warn(
      'sendNotification is disabled on client. Notifications are sent by Cloud Functions.',
    );
    return false;
  }

  /**
   * Send chat notification
   * @param {string} userId - Target user ID
   * @param {string} senderName - Sender name
   * @param {string} message - Message text
   * @param {string} chatRoomId - Chat room ID
   * @returns {Promise<boolean>} Success status
   */
  static async sendChatNotification() {
    console.warn(
      'sendChatNotification is no-op on client. Cloud Functions will deliver notifications on message create.',
    );
    return false;
  }

  /**
   * Send match notification
   * @param {string} userId - Target user ID
   * @param {string} matchName - Match name
   * @returns {Promise<boolean>} Success status
   */
  static async sendMatchNotification(userId, matchName) {
    const notification = {
      title: 'New Match!',
      body: `You have a new match with ${matchName}`,
      data: {
        type: 'match',
        matchName: matchName,
      },
    };

    return this.sendNotification(userId, notification);
  }

  /**
   * Send post notification
   * @param {string} userId - Target user ID
   * @param {string} postTitle - Post title
   * @returns {Promise<boolean>} Success status
   */
  static async sendPostNotification(userId, postTitle) {
    const notification = {
      title: 'New Post in Community',
      body: postTitle,
      data: {
        type: 'post',
        postTitle: postTitle,
      },
    };

    return this.sendNotification(userId, notification);
  }

  /**
   * Subscribe to topic
   * @param {string} topic - Topic name
   * @returns {Promise<boolean>} Success status
   */
  static async subscribeToTopic(topic) {
    try {
      await messaging().subscribeToTopic(topic);
      console.log(`Subscribed to topic: ${topic}`);
      return true;
    } catch (error) {
      console.error('Error subscribing to topic:', error);
      return false;
    }
  }

  /**
   * Unsubscribe from topic
   * @param {string} topic - Topic name
   * @returns {Promise<boolean>} Success status
   */
  static async unsubscribeFromTopic(topic) {
    try {
      await messaging().unsubscribeFromTopic(topic);
      console.log(`Unsubscribed from topic: ${topic}`);
      return true;
    } catch (error) {
      console.error('Error unsubscribing from topic:', error);
      return false;
    }
  }

  /**
   * Clear all notifications
   * @returns {Promise<boolean>} Success status
   */
  static async clearAllNotifications() {
    try {
      // This would typically be handled by the OS
      // For React Native, you might need to use a library like react-native-push-notification
      console.log('Clear all notifications not implemented yet');
      return true;
    } catch (error) {
      console.error('Error clearing notifications:', error);
      return false;
    }
  }

  /**
   * Get notification settings
   * @returns {Promise<Object>} Notification settings
   */
  static async getNotificationSettings() {
    try {
      const authStatus = await messaging().hasPermission();
      return {
        enabled: authStatus === messaging.AuthorizationStatus.AUTHORIZED,
        canRequestPermission:
          authStatus === messaging.AuthorizationStatus.NOT_DETERMINED,
      };
    } catch (error) {
      console.error('Error getting notification settings:', error);
      return {
        enabled: false,
        canRequestPermission: false,
      };
    }
  }
}

export default NotificationService;
