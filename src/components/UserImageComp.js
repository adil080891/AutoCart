import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import {
  fontPixel,
  colors,
  fontFamily,
  widthPixel,
  heightPixel,
  appIcons,
} from '../services';
import ImagePicker from 'react-native-image-crop-picker';
import { auth } from '../services/config/firebaseConfig';
const UserImageComp = () => {
  const handleChangeImage = () => {
    Alert.alert('Change Profile Photo', 'Choose an option', [
      { text: 'Camera', onPress: () => openCamera() },
      { text: 'Gallery', onPress: () => openGallery() },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const openCamera = async () => {
    try {
      const image = await ImagePicker.openCamera({
        width: 400,
        height: 400,
        cropping: false, // Disable cropping to avoid button issues
        compressImageQuality: 0.8,
        mediaType: 'photo',
        includeExif: true,
        forceJpg: true,
      });

      // Upload to Firebase Storage
      const user = auth().currentUser;
      if (user) {
        const imageUrl = await StorageService.uploadProfileImage(
          image.path,
          user.uid,
        );

        // Save URL to user document
        await database().ref(`users/${user.uid}/profileImageUrl`).set(imageUrl);

        setProfileImage(imageUrl);
        Alert.alert('Success', 'Profile picture updated!');
      }
    } catch (err) {
      console.log('Camera cancelled:', err);
      Alert.alert('Error', 'Failed to update profile picture');
    }
  };

  const openGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 400,
        height: 400,
        cropping: false, // Disable cropping to avoid button issues
        compressImageQuality: 0.8,
        mediaType: 'photo',
        includeExif: true,
        forceJpg: true,
      });

      // Upload to Firebase Storage
      const user = auth().currentUser;
      if (user) {
        const imageUrl = await StorageService.uploadProfileImage(
          image.path,
          user.uid,
        );

        // Save URL to user document
        await database().ref(`users/${user.uid}/profileImageUrl`).set(imageUrl);

        setProfileImage(imageUrl);
        Alert.alert('Success', 'Profile picture updated!');
      }
    } catch (err) {
      console.log('Gallery cancelled:', err);
      Alert.alert('Error', 'Failed to update profile picture');
    }
  };
  return (
    <View style={styles.imageWrapper}>
      <Image
        source={profileImage ? { uri: profileImage } : appImages.girl1}
        style={styles.profileImage}
      />
      <TouchableOpacity style={styles.cameraButton} onPress={handleChangeImage}>
        <Image
          source={appIcons.camera}
          style={{ width: widthPixel(15), height: heightPixel(15) }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default UserImageComp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightPink,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: heightPixel(30),
    backgroundColor: colors.lightPink,
  },
  imageWrapper: {
    position: 'relative',
    marginBottom: heightPixel(15),
  },
  profileImage: {
    width: widthPixel(120),
    height: widthPixel(120),
    borderRadius: widthPixel(60),
    borderWidth: 3,
    borderColor: colors.white,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: colors.theme,
    borderRadius: widthPixel(20),
    padding: widthPixel(6),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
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
