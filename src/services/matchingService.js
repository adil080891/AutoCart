import { database } from './config/firebaseConfig';
import NotificationService from './notificationService';

class MatchingService {
  /**
   * Find matches for a user based on their question answers
   * @param {string} userId - Current user's ID
   * @param {string} gender - User's gender ('male' or 'female')
   * @param {Array} userAnswers - Array of user's selected answer IDs
   * @returns {Promise<Array>} Array of matched users
   */
  static async findMatches(userId, gender, userAnswers) {
    try {
      console.log('🔍 Finding matches for user:', userId);
      console.log('🔍 User gender:', gender);
      console.log('🔍 User answers:', userAnswers);

      // Get all users of the same gender (friendship app)
      const questionsRef = database().ref(`questions/${'female'}`);
      const snapshot = await questionsRef.once('value');

      if (!snapshot.exists()) {
        console.log('❌ No users found for gender:', gender);
        return [];
      }

      const allUsers = snapshot.val();
      console.log('🔍 All users in database:', Object.keys(allUsers));
      const matches = [];

      // Check each user's answers
      for (const [otherUserId, otherUserAnswers] of Object.entries(allUsers)) {
        if (otherUserId === userId) {
          console.log('⏭️ Skipping self:', otherUserId);
          continue; // Skip self
        }

        console.log('🔍 Checking user:', otherUserId);
        console.log('🔍 Other user answers:', otherUserAnswers);

        // Calculate match score
        const matchScore = this.calculateMatchScore(
          userAnswers,
          otherUserAnswers,
        );

        console.log('🔍 Match score with', otherUserId, ':', matchScore);

        // Only consider it a match if 4 or more answers match
        if (matchScore >= 4) {
          console.log('✅ Found match with', otherUserId, 'score:', matchScore);
          // Get user profile data
          const userProfile = await this.getUserProfile(otherUserId);
          if (userProfile) {
            matches.push({
              userId: otherUserId,
              matchScore,
              ...userProfile,
            });
          }
        }
      }

      // Sort matches by score (highest first)
      matches.sort((a, b) => b.matchScore - a.matchScore);

      console.log(`Found ${matches.length} matches for user ${userId}`);
      return matches;
    } catch (error) {
      console.error('Error finding matches:', error);
      return [];
    }
  }

  /**
   * Calculate match score between two users' answers
   * @param {Array} userAnswers - Current user's answers
   * @param {Array} otherAnswers - Other user's answers
   * @returns {number} Match score (0-8)
   */
  static calculateMatchScore(userAnswers, otherAnswers) {
    console.log('🔍 Calculating match score...');
    console.log('🔍 User answers:', userAnswers);
    console.log('🔍 Other answers:', otherAnswers);

    if (
      !userAnswers ||
      !otherAnswers ||
      userAnswers.length !== otherAnswers.length
    ) {
      console.log(
        '❌ Invalid answers - lengths:',
        userAnswers?.length,
        otherAnswers?.length,
      );
      return 0;
    }

    let matchCount = 0;

    for (let i = 0; i < userAnswers.length; i++) {
      const userAnswer = userAnswers[i];
      const otherAnswer = otherAnswers[i];

      console.log(
        `🔍 Question ${i}: User=${userAnswer?.answerSelectedId}, Other=${otherAnswer?.answerSelectedId}`,
      );

      // Check if both users selected the same answer for this question
      if (userAnswer?.answerSelectedId && otherAnswer?.answerSelectedId) {
        if (userAnswer.answerSelectedId === otherAnswer.answerSelectedId) {
          matchCount++;
          console.log(`✅ Match on question ${i}!`);
        }
      }
    }

    console.log('🔍 Total matches:', matchCount);
    return matchCount;
  }

  /**
   * Get user profile data
   * @param {string} userId - User ID
   * @returns {Promise<Object|null>} User profile or null
   */
  static async getUserProfile(userId) {
    try {
      const userRef = database().ref(`users/${userId}`);
      const snapshot = await userRef.once('value');

      if (snapshot.exists()) {
        return snapshot.val();
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  }

  /**
   * Create a match between two users
   * @param {string} userId1 - First user ID
   * @param {string} userId2 - Second user ID
   * @param {number} matchScore - Match score
   * @returns {Promise<boolean>} Success status
   */
  static async createMatch(userId1, userId2, matchScore) {
    try {
      console.log('🔧 Creating match between:', userId1, 'and', userId2);
      console.log('🔧 Match score:', matchScore);

      const matchId = `${userId1}_${userId2}`;
      const reverseMatchId = `${userId2}_${userId1}`;

      const matchData = {
        matchId,
        userId1: userId1,
        userId2: userId2,
        matchScore,
        createdAt: database.ServerValue.TIMESTAMP,
        status: 'active', // active, blocked, unmatched
      };

      console.log('🔧 Match data:', matchData);

      // Create match in both directions
      await database().ref(`matches/${matchId}`).set(matchData);
      await database()
        .ref(`matches/${reverseMatchId}`)
        .set({
          ...matchData,
          userId1: userId2,
          userId2: userId1,
          matchId: reverseMatchId,
        });

      console.log('✅ Match created in database');

      // Send notifications to both users
      try {
        // Get user profiles for notification names
        const user1Profile = await this.getUserProfile(userId1);
        const user2Profile = await this.getUserProfile(userId2);

        // Send notification to user2 about the match with user1
        if (user1Profile?.name) {
          await NotificationService.sendMatchNotification(
            userId2,
            user1Profile.name,
          );
        }

        // Send notification to user1 about the match with user2
        if (user2Profile?.name) {
          await NotificationService.sendMatchNotification(
            userId1,
            user2Profile.name,
          );
        }
      } catch (notificationError) {
        console.error('Error sending match notifications:', notificationError);
        // Don't fail the match creation if notifications fail
      }

      console.log(`Match created between ${userId1} and ${userId2}`);
      return true;
    } catch (error) {
      console.error('Error creating match:', error);
      return false;
    }
  }

  /**
   * Get all matches for a user
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of matches
   */
  static async getUserMatches(userId) {
    console.log('🔍 Getting matches for user:', userId);
    try {
      const matchesRef = database().ref('matches');
      const snapshot = await matchesRef
        .orderByChild('userId1')
        .equalTo(userId)
        .once('value');

      const matches = [];
      snapshot.forEach(childSnapshot => {
        const matchData = childSnapshot.val();
        if (matchData && matchData.status === 'active') {
          matches.push({
            id: childSnapshot.key,
            ...matchData,
          });
        }
      });

      return matches;
    } catch (error) {
      console.error('Error getting user matches:', error);
      return [];
    }
  }

  /**
   * Check if two users are already matched
   * @param {string} userId1 - First user ID
   * @param {string} userId2 - Second user ID
   * @returns {Promise<boolean>} True if already matched
   */
  static async areUsersMatched(userId1, userId2) {
    try {
      const matchId = `${userId1}_${userId2}`;
      const matchRef = database().ref(`matches/${matchId}`);
      const snapshot = await matchRef.once('value');

      return snapshot.exists() && snapshot.val().status === 'active';
    } catch (error) {
      console.error('Error checking if users are matched:', error);
      return false;
    }
  }

  /**
   * Process matches after user completes questions
   * @param {string} userId - User ID
   * @param {string} gender - User's gender
   * @param {Array} userAnswers - User's answers
   * @returns {Promise<Array>} Array of new matches created
   */
  static async processMatchesAfterSignup(userId, gender, userAnswers) {
    try {
      console.log('🚀 Processing matches for new user:', userId);
      console.log('🚀 Gender:', gender);
      console.log('🚀 User answers:', userAnswers);

      // Find potential matches
      const potentialMatches = await this.findMatches(
        userId,
        gender,
        userAnswers,
      );

      console.log('🚀 Potential matches found:', potentialMatches.length);
      console.log('🚀 Potential matches:', potentialMatches);

      const newMatches = [];

      // Create matches for users with 4+ matching answers
      for (const match of potentialMatches) {
        console.log('🔍 Checking if already matched with:', match.userId);
        const isAlreadyMatched = await this.areUsersMatched(
          userId,
          match.userId,
        );

        if (!isAlreadyMatched) {
          console.log('✅ Creating new match with:', match.userId);
          const matchCreated = await this.createMatch(
            userId,
            match.userId,
            match.matchScore,
          );
          if (matchCreated) {
            console.log('✅ Match created successfully!');
            newMatches.push(match);
          } else {
            console.log('❌ Failed to create match');
          }
        } else {
          console.log('⏭️ Already matched with:', match.userId);
        }
      }

      console.log(
        `Created ${newMatches.length} new matches for user ${userId}`,
      );
      return newMatches;
    } catch (error) {
      console.error('Error processing matches:', error);
      return [];
    }
  }
}

export default MatchingService;
