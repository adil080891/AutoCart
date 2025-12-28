import { database } from './config/firebaseConfig';
import moment from 'moment';

class StreaksService {
  /**
   * Create a new streak
   * @param {string} userId - User ID
   * @param {Object} streakData - Streak data
   * @returns {Promise<string>} Streak ID
   */
  static async createStreak(userId, streakData) {
    try {
      const streakRef = database().ref(`streaks/${userId}`).push();
      const streakId = streakRef.key;

      const streak = {
        id: streakId,
        userId,
        title: streakData.title,
        description: streakData.description,
        imageUrl: streakData.imageUrl || null, // Optional image
        date: moment().format('YYYY-MM-DD'),
        createdAt: database.ServerValue.TIMESTAMP,
        updatedAt: database.ServerValue.TIMESTAMP,
        isActive: true,
      };

      await streakRef.set(streak);
      console.log('Streak created:', streakId);
      return streakId;
    } catch (error) {
      console.error('Error creating streak:', error);
      throw error;
    }
  }

  /**
   * Get all streaks for a user
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of streaks
   */
  static async getUserStreaks(userId) {
    try {
      const streaksRef = database().ref(`streaks/${userId}`);
      const snapshot = await streaksRef.orderByChild('createdAt').once('value');

      const streaks = [];
      snapshot.forEach(childSnapshot => {
        const streakData = childSnapshot.val();
        if (streakData && streakData.isActive) {
          streaks.push({
            id: childSnapshot.key,
            ...streakData,
          });
        }
      });

      // Sort by creation date (newest first)
      streaks.sort((a, b) => b.createdAt - a.createdAt);
      return streaks;
    } catch (error) {
      console.error('Error getting user streaks:', error);
      return [];
    }
  }

  /**
   * Get streak by ID
   * @param {string} userId - User ID
   * @param {string} streakId - Streak ID
   * @returns {Promise<Object|null>} Streak data or null
   */
  static async getStreakById(userId, streakId) {
    try {
      const streakRef = database().ref(`streaks/${userId}/${streakId}`);
      const snapshot = await streakRef.once('value');

      if (snapshot.exists()) {
        return {
          id: streakId,
          ...snapshot.val(),
        };
      }
      return null;
    } catch (error) {
      console.error('Error getting streak by ID:', error);
      return null;
    }
  }

  /**
   * Update a streak
   * @param {string} userId - User ID
   * @param {string} streakId - Streak ID
   * @param {Object} updateData - Data to update
   * @returns {Promise<boolean>} Success status
   */
  static async updateStreak(userId, streakId, updateData) {
    try {
      const streakRef = database().ref(`streaks/${userId}/${streakId}`);
      const updates = {
        ...updateData,
        updatedAt: database.ServerValue.TIMESTAMP,
      };

      await streakRef.update(updates);
      console.log('Streak updated:', streakId);
      return true;
    } catch (error) {
      console.error('Error updating streak:', error);
      return false;
    }
  }

  /**
   * Delete a streak
   * @param {string} userId - User ID
   * @param {string} streakId - Streak ID
   * @returns {Promise<boolean>} Success status
   */
  static async deleteStreak(userId, streakId) {
    try {
      const streakRef = database().ref(`streaks/${userId}/${streakId}`);
      await streakRef.remove();
      console.log('Streak deleted:', streakId);
      return true;
    } catch (error) {
      console.error('Error deleting streak:', error);
      return false;
    }
  }

  /**
   * Get streaks for calendar view
   * @param {string} userId - User ID
   * @param {string} month - Month in YYYY-MM format
   * @returns {Promise<Array>} Array of streaks for the month
   */
  static async getStreaksForMonth(userId, month) {
    try {
      const streaksRef = database().ref(`streaks/${userId}`);
      const snapshot = await streaksRef
        .orderByChild('date')
        .startAt(`${month}-01`)
        .endAt(`${month}-31`)
        .once('value');

      const streaks = [];
      snapshot.forEach(childSnapshot => {
        const streakData = childSnapshot.val();
        if (streakData && streakData.isActive) {
          streaks.push({
            id: childSnapshot.key,
            ...streakData,
          });
        }
      });

      return streaks;
    } catch (error) {
      console.error('Error getting streaks for month:', error);
      return [];
    }
  }

  /**
   * Get streak statistics
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Streak statistics
   */
  static async getStreakStats(userId) {
    try {
      const streaks = await this.getUserStreaks(userId);

      const stats = {
        totalStreaks: streaks.length,
        thisWeek: 0,
        thisMonth: 0,
        longestStreak: 0,
        currentStreak: 0,
      };

      const now = moment();
      const weekStart = now.clone().startOf('week');
      const monthStart = now.clone().startOf('month');

      streaks.forEach(streak => {
        const streakDate = moment(streak.date);

        if (streakDate.isAfter(weekStart)) {
          stats.thisWeek++;
        }

        if (streakDate.isAfter(monthStart)) {
          stats.thisMonth++;
        }
      });

      return stats;
    } catch (error) {
      console.error('Error getting streak stats:', error);
      return {
        totalStreaks: 0,
        thisWeek: 0,
        thisMonth: 0,
        longestStreak: 0,
        currentStreak: 0,
      };
    }
  }

  // Removed the problematic uploadStreakImage method
  // Image uploads should be handled directly through StorageService
}

export default StreaksService;
