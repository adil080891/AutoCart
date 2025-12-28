import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import {
  appIcons,
  appImages,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';

const UserPicComp = ({
  profileImage,
  onChangeImage,
  handleChangeImage,
  loading,
}) => {
  return (
    <View style={styles.imageWrapper}>
      {profileImage ? (
        <View style={styles.imageContainer}>
          <Image
            resizeMode="cover"
            source={profileImage ? { uri: profileImage } : appImages.girl1}
            style={styles.profileImage}
          />
          {/* Gradient overlay for depth */}
          <View style={styles.imageOverlay} />
        </View>
      ) : (
        <View style={styles.placeholderContainer}>
          <TouchableOpacity
            onPress={handleChangeImage}
            style={styles.placeholderButton}
            activeOpacity={0.7}
          >
            <View style={styles.placeholderIconWrapper}>
              <Image
                resizeMode="contain"
                source={appIcons.camera}
                style={styles.placeholderIcon}
                tintColor={colors.theme}
              />
            </View>
            <Text style={styles.placeholderText}>Add Photo</Text>
            <Text style={styles.placeholderSubtext}>
              Tap to select an image
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {profileImage && (
        <TouchableOpacity
          style={styles.cameraButton}
          onPress={handleChangeImage}
          disabled={loading}
          activeOpacity={0.8}
        >
          <View style={styles.cameraButtonInner}>
            <Image
              resizeMode="contain"
              source={appIcons.camera}
              style={styles.cameraIcon}
              tintColor={colors.white}
            />
          </View>
        </TouchableOpacity>
      )}

      {loading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingCard}>
            <View style={styles.loadingSpinner}>
              <Text style={styles.loadingDot}>●</Text>
              <Text style={[styles.loadingDot, styles.loadingDotDelay1]}>
                ●
              </Text>
              <Text style={[styles.loadingDot, styles.loadingDotDelay2]}>
                ●
              </Text>
            </View>
            <Text style={styles.loadingText}>Uploading...</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default UserPicComp;

const styles = StyleSheet.create({
  imageWrapper: {
    position: 'relative',
    marginBottom: heightPixel(15),
    alignItems: 'center',
  },
  imageContainer: {
    width: widthPixel(350),
    height: widthPixel(270),
    borderRadius: widthPixel(24),
    overflow: 'hidden',
    shadowColor: colors.theme || '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: widthPixel(24),
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30%',
    backgroundColor: 'transparent',
  },
  placeholderContainer: {
    width: widthPixel(350),
    height: widthPixel(270),
    borderRadius: widthPixel(24),
    overflow: 'hidden',
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  placeholderButton: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lightPink || '#FFF5F7',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.theme || '#FF69B4',
    borderRadius: widthPixel(24),
  },
  placeholderIconWrapper: {
    width: widthPixel(80),
    height: widthPixel(80),
    borderRadius: widthPixel(40),
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: heightPixel(16),
    shadowColor: colors.theme || '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  placeholderIcon: {
    width: widthPixel(36),
    height: widthPixel(36),
  },
  placeholderText: {
    fontSize: fontPixel(20),
    fontFamily: fontFamily.appTextBold,
    color: colors.theme || '#FF69B4',
    marginTop: heightPixel(8),
    marginBottom: heightPixel(4),
  },
  placeholderSubtext: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray || '#999',
  },
  cameraButton: {
    position: 'absolute',
    bottom: heightPixel(20),
    right: widthPixel(20),
    width: widthPixel(64),
    height: widthPixel(64),
    borderRadius: widthPixel(32),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  cameraButtonInner: {
    width: '100%',
    height: '100%',
    borderRadius: widthPixel(32),
    backgroundColor: colors.theme || '#FF69B4',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.white,
  },
  cameraIcon: {
    width: widthPixel(28),
    height: widthPixel(28),
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: widthPixel(24),
  },
  loadingCard: {
    backgroundColor: colors.white,
    paddingHorizontal: widthPixel(32),
    paddingVertical: heightPixel(24),
    borderRadius: widthPixel(16),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  loadingSpinner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: heightPixel(12),
  },
  loadingDot: {
    fontSize: fontPixel(24),
    color: colors.theme || '#FF69B4',
    marginHorizontal: widthPixel(4),
  },
  loadingDotDelay1: {
    opacity: 0.6,
  },
  loadingDotDelay2: {
    opacity: 0.3,
  },
  loadingText: {
    color: colors.theme || '#FF69B4',
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
  },

  // Keeping other styles for reference
  container: {
    flex: 1,
    backgroundColor: colors.lightPink,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: heightPixel(30),
    backgroundColor: colors.lightPink,
  },
  name: {
    fontSize: fontPixel(24),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    marginBottom: heightPixel(5),
  },
  email: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
    marginBottom: heightPixel(20),
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: widthPixel(40),
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: fontPixel(20),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    marginBottom: heightPixel(5),
  },
  statLabel: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
  },
  settingsContainer: {
    marginTop: heightPixel(20),
    paddingHorizontal: widthPixel(20),
    backgroundColor: colors.lightPink,
  },
  sectionTitle: {
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    marginBottom: heightPixel(15),
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(15),
    backgroundColor: colors.lightPink,
    marginBottom: heightPixel(1),
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: fontPixel(20),
    marginRight: widthPixel(15),
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(2),
  },
  settingDescription: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
    lineHeight: fontPixel(16),
  },
  settingArrow: {
    fontSize: fontPixel(20),
    color: colors.gray,
  },
  logoutButton: {
    backgroundColor: colors.theme,
    marginHorizontal: widthPixel(20),
    marginVertical: heightPixel(30),
    paddingVertical: heightPixel(15),
    borderRadius: widthPixel(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButtonText: {
    color: colors.white,
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
  },
  previewButton: {
    backgroundColor: colors.theme,
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(10),
    borderRadius: widthPixel(20),
    marginTop: heightPixel(15),
  },
  previewButtonText: {
    color: colors.white,
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextSemiBold,
  },
  moodSection: {
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(20),
    backgroundColor: colors.lightPink,
  },
  moodBadgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: heightPixel(10),
  },
  moodBadge: {
    margin: widthPixel(5),
  },
  selectedMoodBadge: {
    opacity: 0.8,
  },
  interestsSection: {
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(20),
    backgroundColor: colors.lightPink,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: heightPixel(10),
  },
  interestTag: {
    backgroundColor: colors.white,
    paddingHorizontal: widthPixel(12),
    paddingVertical: heightPixel(6),
    borderRadius: widthPixel(15),
    margin: widthPixel(3),
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  selectedInterestTag: {
    backgroundColor: colors.theme,
    borderColor: colors.theme,
  },
  interestText: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.black,
  },
  selectedInterestText: {
    color: colors.white,
  },
});
