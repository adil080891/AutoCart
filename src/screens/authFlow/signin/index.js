import React, { useContext, useState } from 'react';
import { View, Text, Image, Alert, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { auth, database } from '../../../services/config/firebaseConfig';

import {
  appIcons,
  appImages,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  routes,
  widthPixel,
} from '../../../services';
import { styles } from './styles';
import { userSave } from '../../../redux/Slices/splashSlice';
import {
  loginSuccess,
  setLoading,
  setError,
  clearError,
} from '../../../redux/Slices/authSlice';
import themeContext from '../../../services/config/themeContext';
import AppTextInput from '../../../components/AppTextInput';
import Button from '../../../components/button';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import NotificationService from '../../../services/notificationService';
import GlobalView from '../../../components/GlobalView';
import LinearGradient from 'react-native-linear-gradient';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSecure, setIsSecure] = useState(true);
  const theme = useContext(themeContext);
  const dispatch = useDispatch();

  // Get loading state from Redux
  const { loading } = useSelector(state => state.auth);

  // Email validation function
  const isValidEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Get user-friendly error messages
  const getFirebaseErrorMessage = errorCode => {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No account found with this email address. Please sign up first.';
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled. Please contact support.';
      case 'auth/too-many-requests':
        return 'Too many unsuccessful attempts. Please try again later.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your internet connection and try again.';
      case 'auth/invalid-credential':
        return 'Invalid email or password. Please check your credentials and try again.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  };

  // Validation function
  const validateInputs = () => {
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Please enter your email address.');
      return false;
    }

    if (!password) {
      Alert.alert('Validation Error', 'Please enter your password.');
      return false;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address.');
      return false;
    }

    return true;
  };

  const handleFirebaseLogin = async () => {
    // Validate inputs first
    if (!validateInputs()) {
      return;
    }

    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      // Sign in with email and password
      const userCredential = await auth().signInWithEmailAndPassword(
        email.trim().toLowerCase(),
        password,
      );

      const user = userCredential?.user;

      // Get user data from Realtime Database
      const userSnapshot = await database()
        .ref(`users/${user?.uid}`)
        .once('value');

      const userData = userSnapshot?.val();

      if (userData) {
        try {
          await user.updateProfile({
            displayName: userData.fullName,
            photoURL: userData.profileImageUrl,
          });
          console.log('Firebase Auth profile updated!');
        } catch (e) {
          console.error('Error updating Firebase Auth profile:', e);
        }
        console.log('User logged in successfully:', user?.uid);
        console.log('User data:', userData);
        const getToken = await NotificationService.getToken();
        console.log(getToken, 'FCM Token:====>');
        await database().ref(`users/${user?.uid}`).update({
          // ...userData,
          fcmToken: getToken,
        });
        // Update Redux auth state
        dispatch(loginSuccess(user));
        dispatch(userSave(true));

        // Show success message
        Alert.alert(
          'Welcome Back!',
          `Hello ${userData?.name || user?.displayName || 'User'}!`,
          [
            {
              text: 'OK',
              onPress: () => navigation.replace(routes.drawer),
            },
          ],
        );
      } else {
        // User data not found in database, but auth succeeded
        console.log('User authenticated but no data found in database');
        dispatch(loginSuccess(user));
        dispatch(userSave(true));
        navigation.replace(routes.drawer);
      }
    } catch (error) {
      console.error('Login error:', error);
      dispatch(setError(getFirebaseErrorMessage(error.code)));

      // Show user-friendly error message
      Alert.alert('Login Failed', getFirebaseErrorMessage(error.code));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <GlobalView
      noPaddingTop
      // backgroundColor={colors.newPrimary}
      // statusBarStyle="light-content"
    >
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'flex-end',
        }}
        enableOnAndroid={true}
        extraScrollHeight={heightPixel(40)}
        keyboardShouldPersistTaps="handled"
        style={{ zIndex: 12 }}
      >
        {/* Top Image Overlay */}
        <Image
          // resizeMode="contain"
          source={appImages.login}
          style={{
            position: 'absolute',
            // bottom: 50,
            top: 0,
            left: 0,
            width: widthPixel(375),
            height: heightPixel(399),
            // zIndex: 1,
          }}
        />

        <View
          style={{
            bottom: heightPixel(50),
          }}
        >
          <Text
            style={{
              // marginTop: heightPixel(30),
              fontFamily: fontFamily.appTextBold,
              fontSize: 22,
              color: colors.black,
              alignSelf: 'center',
            }}
          >
            Sign In
          </Text>
          <AppTextInput
            title={'Email Address'}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!loading}
          />
          <AppTextInput
            title={'Password'}
            value={password}
            onChangeText={setPassword}
            rightIcon={isSecure ? appIcons.hide : appIcons.show}
            secureTextEntry={isSecure}
            rightPress={() => !loading && setIsSecure(!isSecure)}
            placeholder="Enter your password"
            editable={!loading}
          />
          <Text
            style={{
              marginTop: heightPixel(10),
              alignSelf: 'flex-end',
              paddingRight: widthPixel(22),
              fontFamily: fontFamily.appTextMedium,
              fontSize: fontPixel(14),
              color: colors.black,
            }}
            // onPress={() => navigation.navigate(routes.forgotPassword)}
          >
            Forgot Password?
          </Text>
          <Button
            onPress={handleFirebaseLogin}
            containerStyle={{
              marginTop: heightPixel(30),
              opacity: loading ? 0.7 : 1,
            }}
            disabled={loading}
          >
            {loading ? (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ActivityIndicator size="small" color={colors.white} />
                <Text style={{ marginLeft: 10, color: colors.white }}>
                  Signing In...
                </Text>
              </View>
            ) : (
              'Sign In'
            )}
          </Button>
          <Text
            onPress={() => !loading && navigation.navigate(routes.signup)}
            style={{
              marginTop: heightPixel(20),
              alignSelf: 'center',
              fontFamily: fontFamily.appTextMedium,
              fontSize: fontPixel(14),
              color: loading ? colors.gray : colors.black,
            }}
          >
            Don't Have Account?{' '}
            <Text
              style={{
                textDecorationLine: 'underline',
                color: loading ? colors.gray : 'blue',
                fontFamily: fontFamily.appTextSemiBold,
              }}
            >
              Sign Up
            </Text>
          </Text>
        </View>
        {/* </LinearGradient> */}
      </KeyboardAwareScrollView>
    </GlobalView>
  );
};

export default LoginScreen;
