import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';

const { width: screenWidth } = Dimensions.get('window');

const MatchComp = ({
  item,
  onChatPress,
  onSkipPress,
  onLikePress,
  total,
  currentIndex,
}) => {
  return (
    <View style={styles.cardWrapper}>
      {/* Main Card Container */}
      <View style={styles.card}>
        {/* Image Section */}
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.image} resizeMode="cover" />

          {/* Gradient Overlay */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.gradient}
          />

          {/* Match Score Badge */}
          <View
            style={{
              paddingHorizontal: widthPixel(10),
              width: '100%',
              alignSelf: 'center',
              // backgroundColor: 'red',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'absolute',
              top: heightPixel(5),
            }}
          >
            <View style={styles.matchBadge}>
              <Text style={styles.matchBadgeText}>
                {item.matchScore}% Match
              </Text>
            </View>
            <View style={styles.totalLength}>
              <Text
                style={{
                  color: colors.newButton,
                  fontFamily: fontFamily.appTextBold,
                }}
              >
                {currentIndex} / {total}
              </Text>
            </View>
          </View>
        </View>

        {/* User Details Section */}
        <View style={styles.detailsContainer}>
          {/* Name and Age */}
          <View style={styles.nameSection}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.age}>, {item.age}</Text>
          </View>

          {/* Bio/Additional Info */}
          {item.bio && (
            <Text style={styles.bio} numberOfLines={2}>
              {item.bio}
            </Text>
          )}

          {/* Interest Tags */}
          {item.interests && item.interests.length > 0 && (
            <View style={styles.interestsContainer}>
              {item.interests.slice(0, 3).map((interest, index) => (
                <View key={index} style={styles.interestTag}>
                  <Text style={styles.interestText}>{interest}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Location/Distance */}
          {item.location && (
            <View style={styles.locationContainer}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.locationText}>{item.location}</Text>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {/* Skip Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.skipButton]}
            onPress={onSkipPress}
            activeOpacity={0.8}
          >
            <Text style={styles.skipIcon}>✕</Text>
          </TouchableOpacity>

          {/* Chat Button */}
          <TouchableOpacity
            style={[styles.actionButton, styles.chatButton]}
            onPress={onChatPress}
            activeOpacity={0.8}
          >
            <Text style={styles.chatIcon}>💬</Text>
          </TouchableOpacity>

          {/* Like Button */}
          {/* <TouchableOpacity
            style={[styles.actionButton, styles.likeButton]}
            onPress={onLikePress}
            activeOpacity={0.8}
          >
            <Text style={styles.likeIcon}>❤️</Text>
          </TouchableOpacity> */}
        </View>
      </View>
    </View>
  );
};

export default MatchComp;

const styles = StyleSheet.create({
  cardWrapper: {
    // backgroundColor: 'red',
    width: screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: widthPixel(20),
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    // backgroundColor: 'red',
    borderRadius: widthPixel(20),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 12,
  },

  // Image Section
  imageContainer: {
    width: '100%',
    height: heightPixel(450),
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: heightPixel(150),
  },
  matchBadge: {
    // left: widthPixel(10),
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: widthPixel(10),
    paddingVertical: heightPixel(3),
    borderRadius: widthPixel(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  totalLength: {
    // left: widthPixel(10),
    backgroundColor: 100,
    paddingHorizontal: widthPixel(10),
    paddingVertical: heightPixel(3),
    borderRadius: widthPixel(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  matchBadgeText: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextBold,
    color: colors.theme,
    opacity: 0.85,
  },

  // Details Section
  detailsContainer: {
    paddingHorizontal: widthPixel(20),
    backgroundColor: '#FFFFFF',
  },
  nameSection: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: heightPixel(8),
  },
  name: {
    fontSize: fontPixel(26),
    fontFamily: fontFamily.appTextBold,
    color: colors.newButton,
  },
  age: {
    fontSize: fontPixel(24),
    fontFamily: fontFamily.appTextMedium,
    color: colors.newButton,
  },
  bio: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: '#666666',
    lineHeight: fontPixel(20),
    marginBottom: heightPixel(12),
  },

  // Interests
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: widthPixel(8),
    marginBottom: heightPixel(12),
  },
  interestTag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: widthPixel(12),
    paddingVertical: heightPixel(6),
    borderRadius: widthPixel(15),
  },
  interestText: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: '#333333',
  },

  // Location
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: fontPixel(14),
    marginRight: widthPixel(4),
  },
  locationText: {
    fontSize: fontPixel(13),
    fontFamily: fontFamily.appTextMedium,
    color: '#888888',
  },

  // Action Buttons
  actionsContainer: {
    paddingHorizontal: widthPixel(70),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: heightPixel(10),
    // paddingHorizontal: widthPixel(20),
    backgroundColor: '#FFFFFF',
    gap: widthPixel(5),
  },
  actionButton: {
    width: widthPixel(60),
    height: widthPixel(60),
    borderRadius: widthPixel(30),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  skipButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  skipIcon: {
    fontSize: fontPixel(28),
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  chatButton: {
    backgroundColor: colors.theme,
    width: widthPixel(70),
    height: widthPixel(70),
  },
  chatIcon: {
    fontSize: fontPixel(28),
  },
  likeButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FFE5E5',
  },
  likeIcon: {
    fontSize: fontPixel(28),
  },
});
