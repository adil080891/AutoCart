import React, { useContext, useState } from 'react';
import { View, Text, Image, Alert, ActivityIndicator } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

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
import themeContext from '../../../services/config/themeContext';
import AppTextInput from '../../../components/AppTextInput';
import Button from '../../../components/button';
import GlobalView from '../../../components/GlobalView';
import LinearGradient from 'react-native-linear-gradient';

const SignupScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSecure, setIsSecure] = useState(true);
  const [isConfirmSecure, setIsConfirmSecure] = useState(true);
  const [loading, setLoading] = useState(false);

  const theme = useContext(themeContext);

  // Email validation function
  const isValidEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidPassword = password =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/.test(password);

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

    if (!confirmPassword) {
      Alert.alert('Validation Error', 'Please confirm your password.');
      return false;
    }

    if (!isValidEmail(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address.');
      return false;
    }

    if (!isValidPassword(password)) {
      Alert.alert(
        'Weak Password',
        'Password must be at least 8 characters long and contain:\n• At least one uppercase letter\n• At least one lowercase letter\n• At least one number',
      );
      return false;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Password Mismatch',
        'Password and confirm password do not match.',
      );
      return false;
    }

    return true;
  };

  const handleContinueToProfile = () => {
    // Validate inputs first
    if (!validateInputs()) {
      return;
    }

    setLoading(true);

    try {
      const userCredentials = {
        email: email.trim().toLowerCase(),
        password,
      };

      // Navigate to complete profile screen
      navigation.navigate(routes.completeProfile, { userCredentials });
    } catch (error) {
      console.error('Signup error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlobalView
      noPaddingTop
      backgroundColor={colors.newPrimary}
      statusBarStyle="light-content"
    >
      <KeyboardAwareScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'flex-end',
        }}
        enableOnAndroid={true}
        // extraScrollHeight={heightPixel(40)}
        keyboardShouldPersistTaps="handled"
        style={{ zIndex: 2 }}
      >
        {/* Top Image Overlay */}
        <Image
          source={appImages.signup}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: widthPixel(375),
            height: heightPixel(320),
            zIndex: 1,
          }}
        />

        {/* Signup Form Container with Gradient Background to match GlobalView */}
        {/* <LinearGradient
          colors={[
            'transparent', // Transparent at top to blend with image
            'rgba(240,232,236,0.1)', // Very subtle pink
            'rgba(235,224,229,0.3)', // Light pink matching GlobalView
            'rgba(230,216,222,0.5)', // Medium pink matching GlobalView
            'rgba(230,216,222,0.8)', // Stronger at bottom
          ]}
          locations={[0, 0.2, 0.5, 0.8, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={{
            width: widthPixel(375),
            minHeight: heightPixel(520),
            borderTopRightRadius: widthPixel(24),
            borderTopLeftRadius: widthPixel(24),
            paddingTop: heightPixel(20),
            // paddingBottom: heightPixel(10),
            // Enhanced shadow for better separation
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: -4,
            },
            shadowOpacity: 0.15,
            shadowRadius: 6,
            elevation: 8,
          }}
        > */}
        <View
          style={{
            bottom: heightPixel(50),
          }}
        >
          <Text
            style={{
              marginTop: heightPixel(20),
              fontFamily: fontFamily.appTextBold,
              fontSize: 22,
              color: colors.black,
              alignSelf: 'center',
            }}
          >
            Sign Up
          </Text>

          <AppTextInput
            keyboardType="email-address"
            title={'Email Address'}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            // keyboardType="email-address"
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

          <AppTextInput
            title={'Confirm Password'}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            rightIcon={isConfirmSecure ? appIcons.hide : appIcons.show}
            secureTextEntry={isConfirmSecure}
            rightPress={() => !loading && setIsConfirmSecure(!isConfirmSecure)}
            placeholder="Confirm your password"
            editable={!loading}
          />

          <Button
            onPress={handleContinueToProfile}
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
                  Please wait...
                </Text>
              </View>
            ) : (
              'Complete Profile'
            )}
          </Button>

          <Text
            onPress={() => !loading && navigation.navigate(routes.login)}
            style={{
              marginTop: heightPixel(20),
              alignSelf: 'center',
              fontFamily: fontFamily.appTextMedium,
              fontSize: fontPixel(14),
              color: loading ? colors.gray : colors.black,
            }}
          >
            Already Have Account?{' '}
            <Text
              style={{
                textDecorationLine: 'underline',
                color: loading ? colors.gray : 'blue',
                fontFamily: fontFamily.appTextSemiBold,
              }}
            >
              Sign In
            </Text>
          </Text>
        </View>
        {/* </LinearGradient> */}
      </KeyboardAwareScrollView>
    </GlobalView>
  );
};

export default SignupScreen;
