import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  appIcons,
  appImages,
  heightPixel,
  widthPixel,
} from '../../../services';
import storage from '@react-native-firebase/storage';
import ImagePicker from 'react-native-image-crop-picker';
import GlobalView from '../../../components/GlobalView';
import AppTextInput from '../../../components/AppTextInput';
import DatePickerComp from '../../../components/DatePickerComp';
import moment from 'moment';
import Button from '../../../components/button';
import ChatHeader from '../../../components/ChatHeader';
import { useFocusEffect } from '@react-navigation/native';
import { auth, database } from '../../../services/config/firebaseConfig';
import { useSelector } from 'react-redux';
const EditProfile = ({ navigation }) => {
  const [profileImage, setProfileImage] = useState(null);
  const [email, setEmail] = useState('');
  const [isSecure, setIsSecure] = useState(true);
  const [fullName, setFullName] = useState('');
  const [date, setDate] = useState(new Date());
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const { user } = useSelector(state => state.auth);
  const openGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        compressImageQuality: 0.8,
      });
      setProfileImage(image.path);
    } catch (err) {
      console.log('Gallery cancelled:', err);
    }
  };
  useFocusEffect(
    React.useCallback(() => {
      const unsub = auth().onAuthStateChanged(async u => {
        if (!u) {
          // Not signed in → go to auth
          navigation.reset({ index: 0, routes: [{ name: routes.auth }] });
          return;
        }
        // Load /users/{uid}
        try {
          const snap = await database().ref(`users/${u.uid}`).once('value');
          const val = snap.val() || {};
          console.log('User profile data:', val);
          // setUserDoc(val);
          setFullName(val.displayName || '');
          setEmail(u.email || val.email || '');
          if (val.dob) {
            const dobDate = new Date(val.dob);
            if (!isNaN(dobDate.getTime())) {
              setDate(dobDate);
            }
          }

          // If you ever store a profile image URL in /users, prefer that.
          // Otherwise, fall back to user.photoURL.
          setProfileImage(val.profileImageUrl || u.photoURL || null);

          // Load real statistics
          // await loadUserStats(u.uid);
        } catch (e) {
          console.log('Profile load error:', e);
        } finally {
          // setLoading(false);
        }
      });
      return unsub;
    }, [navigation]),
  );

  const handleChangeImage = () => {
    Alert.alert('Change Profile Photo', 'Choose an option', [
      { text: 'Camera', onPress: () => openCamera() },
      // { text: 'Gallery', onPress: () => openGallery() },
      { text: 'Gallery', onPress: () => handleUpload() },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const openCamera = async () => {
    try {
      setLoading(true);
      const result = await ImagePicker.openCamera({
        width: widthPixel(350),
        height: widthPixel(270),
        cropping: true, // Disable cropping to avoid button issues
        compressImageQuality: 0.8,
        mediaType: 'photo',
        includeExif: true,
        forceJpg: true,
      });

      // Upload to Firebase Storage
      if (!result?.path) {
        console.log('No image selected');
        return;
      }

      // Keep file:// intact for both platforms
      const fileUri = result.path;
      setLoading(true);
      const fileName = `images/${user.uid || 'photo.jpg'}`;
      console.log('Uploading file:', fileUri, 'to:', fileName);

      const reference = storage().ref(fileName);

      // Track upload state
      const task = reference.putFile(fileUri);
      task.on('state_changed', snapshot => {
        console.log(
          'Progress:',
          snapshot.bytesTransferred,
          '/',
          snapshot.totalBytes,
        );
      });

      await task; // Wait for completion

      console.log('Upload complete. Fetching URL...');
      const url = await reference.getDownloadURL();
      database().ref(`users/${user.uid}/profileImageUrl`).set(url);
      setProfileImage(url);
      setLoading(false);
      console.log('✅ Download URL:', url);

      return url;
    } catch (error) {
      setLoading(false);
      console.error('❌ Upload failed:', error);
    }
  };

  const handleUpload = async () => {
    try {
      const result = await ImagePicker.openPicker({
        width: widthPixel(450),
        height: widthPixel(370),
        cropping: true,
        // compressImageQuality: 0.8,
        mediaType: 'photo',
      });

      if (!result?.path) {
        console.log('No image selected');
        return;
      }

      // Keep file:// intact for both platforms
      const fileUri = result.path;
      setLoading(true);
      const fileName = `images/${user.uid || 'photo.jpg'}`;
      console.log('Uploading file:', fileUri, 'to:', fileName);

      const reference = storage().ref(fileName);

      // Track upload state
      const task = reference.putFile(fileUri);
      task.on('state_changed', snapshot => {
        console.log(
          'Progress:',
          snapshot.bytesTransferred,
          '/',
          snapshot.totalBytes,
        );
      });

      await task; // Wait for completion

      console.log('Upload complete. Fetching URL...');
      const url = await reference.getDownloadURL();
      database().ref(`users/${user.uid}/profileImageUrl`).set(url);
      setProfileImage(url);
      setLoading(false);
      console.log('✅ Download URL:', url);

      return url;
    } catch (error) {
      setLoading(false);
      console.error('❌ Upload failed:', error);
    }
  };
  const updateProfile = async () => {
    try {
      setLoading(true);
      const userRef = database().ref(`users/${user.uid}`);
      await userRef.update({
        displayName: fullName,
        dateOfBirth: moment(date).format('YYYY-MM-DD'),
        // Add other fields as needed
      });
      // Optionally update Firebase Auth profile
      await auth().currentUser.updateProfile({
        displayName: fullName,
        photoURL: profileImage,
      });
      setLoading(false);
      Alert.alert('Success', 'Profile updated successfully');
      navigation.goBack();
    } catch (error) {
      setLoading(false);
      console.error('Profile update error:', error);
      Alert.alert('Error', 'Failed to update profile');
    }
  };
  return (
    <GlobalView>
      <ChatHeader
        noHi
        // noTopPadding
        isback
        onPressBack={() => navigation.goBack()}
      />
      <View style={styles.container}>
        <View style={styles.imageWrapper}>
          <Image
            source={
              profileImage ? { uri: profileImage } : appImages.girl1 // fallback image
            }
            style={styles.profileImage}
          />
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={handleChangeImage}
          >
            <Image
              source={appIcons.camera}
              style={{
                width: widthPixel(15),
                height: heightPixel(15),
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <AppTextInput
        title={'Full Name'}
        value={fullName}
        onChangeText={setFullName}
      />
      {/* <AppTextInput
        rightPress={() => setOpen(true)}
        inputPress={() => setOpen(true)}
        rightIcon={appIcons.downIcon}
        title={'DOB'}
        value={moment(date).format('DD/MM/YYYY')}
      /> */}
      <AppTextInput
        editable={false}
        title={'Email Address'}
        value={email}
        onChangeText={setEmail}
      />
      <DatePickerComp
        date={date}
        open={open}
        setDate={setDate}
        setOpen={setOpen}
        onConfirm={val => {
          setOpen(false);
          setDate(val);
        }}
      />
      <Button
        // onPress={() => navigation.goBack()}
        onPress={updateProfile}
        // loading={loading}
        // disabled={loading}
        // title="Save"
        // buttonStyle={{ marginTop: heightPixel(30) }}
        //
        containerStyle={{ marginTop: heightPixel(30) }}
      >
        Continue
      </Button>
    </GlobalView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 20,
  },
  imageWrapper: {
    position: 'relative',
  },
  profileImage: {
    width: widthPixel(120),
    height: widthPixel(120),
    borderRadius: 60,
    // backgroundColor: '#ddd',
    // backgroundColor: 'red',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#ff4b8c',
    borderRadius: 20,
    padding: 6,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },
  location: {
    fontSize: 14,
    color: 'gray',
  },
  containerAbout: {
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#e91e63', // pink border like in your screenshot
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center',
    color: '#000',
  },
  row: {
    marginBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    paddingBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
  },
  value: {
    fontSize: 14,
    fontWeight: '400',
    color: '#666',
  },
});
