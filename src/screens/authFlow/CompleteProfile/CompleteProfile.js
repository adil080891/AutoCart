import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import ImagePicker from 'react-native-image-crop-picker';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';

import GlobalView from '../../../components/GlobalView';
import UserPicComp from '../../../components/UserPicComp';
import AppTextInput from '../../../components/AppTextInput';
import DatePickerComp from '../../../components/DatePickerComp';

import {
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
  routes,
  appIcons,
} from '../../../services';
import Button from '../../../components/button';

const CompleteProfile = ({ route }) => {
  const navigation = useNavigation();
  const { email, password, confirmPassword } =
    route?.params?.userCredentials || {};

  // State variables
  const [fullName, setFullName] = useState('');
  const [isImage, setIsImage] = useState('');
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  //   const [gender, setGender] = useState('');
  const [loading, setLoading] = useState(false);

  // Validation functions
  const isValidAge = selectedDate => moment().diff(selectedDate, 'years') >= 13;

  const validateInputs = () => {
    if (isImage === '') {
      Alert.alert('Validation Error', 'Please select profile image.');
      return false;
    }
    if (!fullName.trim()) {
      Alert.alert('Validation Error', 'Please enter your full name.');
      return false;
    }

    if (!isValidAge(date)) {
      Alert.alert(
        'Age Restriction',
        'You must be at least 13 years old to create an account.',
      );
      return false;
    }
    return true;
  };

  const handleContinueToQuestions = () => {
    if (!validateInputs()) return;

    const userDraft = {
      fullName: fullName.trim(),
      email: email?.trim().toLowerCase(),
      password: password,
      dateOfBirth: moment(date).format('YYYY-MM-DD'),
      age: moment().diff(moment(date, 'YYYY-MM-DD'), 'years'),
      gender: 'female',
      isImage: isImage,
    };

    navigation.navigate(routes.questions, { userDraft });
  };

  const handleImagePicker = () => {
    Alert.alert('Change Profile Photo', 'Choose an option', [
      { text: 'Camera', onPress: () => openCamera() },
      { text: 'Gallery', onPress: () => handleUpload() },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const openCamera = async () => {
    try {
      const result = await ImagePicker.openCamera({
        width: 1080,
        height: 1080,
        cropping: true,
        mediaType: 'photo',
        includeExif: true,
      });

      if (!result?.path) {
        console.log('No image selected');
        return;
      }
      console.log('Image selected:', result);
      setIsImage(result);
    } catch (error) {
      console.error('❌ Camera failed:', error);
    }
  };

  const handleUpload = async () => {
    try {
      const result = await ImagePicker.openPicker({
        width: 1080,
        height: 1080,
        cropping: true,
        mediaType: 'photo',
      });

      if (!result?.path) {
        console.log('No image selected');
        return;
      }
      console.log('Image selected:', result);
      setIsImage(result);
    } catch (error) {
      console.error('❌ Upload failed:', error);
    }
  };

  const genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
  ];

  return (
    console.log(email, 'asdasad==<>'),
    (
      <GlobalView hideStatusBar>
        <KeyboardAwareScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          enableOnAndroid={true}
          extraScrollHeight={heightPixel(20)}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Complete Your Profile</Text>
            <Text style={styles.subtitle}>
              Add your details to create your account
            </Text>
          </View>

          {/* Profile Image */}
          <View
            style={{
              alignItems: 'center',
              marginTop: heightPixel(10),
            }}
          >
            <UserPicComp
              handleChangeImage={handleImagePicker}
              profileImage={isImage?.path}
            />
          </View>

          {/* Form Fields */}
          <View style={styles.formFields}>
            {/* Full Name */}
            <AppTextInput
              title="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
            />

            {/* Date of Birth */}
            <AppTextInput
              rightPress={() => setOpen(true)}
              inputPress={() => setOpen(true)}
              rightIcon={appIcons.downIcon}
              title="Date of Birth"
              value={moment(date).format('DD/MM/YYYY')}
              placeholder="Select your date of birth"
            />

            {/* Gender Selection */}
          </View>

          {/* Continue Button */}
          <Button
            onPress={handleContinueToQuestions}
            containerStyle={{ marginTop: heightPixel(10) }}
          >
            CONTINUE
          </Button>
        </KeyboardAwareScrollView>

        {/* Date Picker Modal */}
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
      </GlobalView>
    )
  );
};

export default CompleteProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(40),
  },

  header: {
    alignItems: 'center',
    marginBottom: heightPixel(24),
  },
  title: {
    fontSize: fontPixel(28),
    fontFamily: fontFamily.appTextBold,
    color: colors.theme,
    textAlign: 'center',
    marginBottom: heightPixel(8),
  },
  subtitle: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextRegular,
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: fontPixel(22),
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: heightPixel(24),
  },
  formFields: {
    marginBottom: heightPixel(32),
  },
  dateInput: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: widthPixel(12),
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(16),
    marginBottom: heightPixel(16),
    backgroundColor: colors.white,
  },
  dateLabel: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.darkGray,
    marginBottom: heightPixel(4),
  },
  dateValue: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextRegular,
    color: colors.black,
  },
  genderSection: {
    marginBottom: heightPixel(16),
  },
  genderLabel: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextMedium,
    color: colors.black,
    marginBottom: heightPixel(12),
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderOption: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: widthPixel(8),
    paddingVertical: heightPixel(12),
    marginHorizontal: widthPixel(4),
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  selectedGenderOption: {
    borderColor: colors.theme,
    borderWidth: 2,
    backgroundColor: colors.theme + '10',
  },
  genderOptionText: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextRegular,
    color: colors.darkGray,
  },
  selectedGenderText: {
    color: colors.theme,
    fontFamily: fontFamily.appTextMedium,
  },
});
