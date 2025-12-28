import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StatusBar,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Platform,
  Image,
} from 'react-native';
import { appImages, hp, wp, heightPixel, widthPixel } from '../../../services';
import { Button, Buttons } from '../../../components';
// import { styles } from './style';
// import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import {
  appIcons,
  colors,
  loaderStyles,
  routes,
  fontFamily,
  fontPixel,
} from '../../../services';
import {
  NotificationListner,
  requestUserPermission,
} from '../../../services/helpingMethods';
import notifee from '@notifee/react-native';
const WINDOW_WIDTH = Dimensions.get('screen').width;
const SCREEN_HEIGHT = Dimensions.get('screen').height;
const Splash = ({ navigation }) => {
  // const { t } = useTranslation();
  const [indicator, setIndicator] = useState(0);
  const listRef = useRef(null);
  React.useEffect(() => {
    // performTimeConsumingTask()
  }, []);
  const handleNextButton = () => {
    // navigation.navigate(routes.login);
    navigation.navigate(routes.welcome);
    // dispatch(userSurveySave(true))
  };

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        {/* <Text>{'Splash Screen'}</Text> */}
        <StatusBar
          // translucent={true}
          // backgroundColor={colors.transparent}
          barStyle={'dark-content'}
        />

        <ImageBackground
          source={appImages.splash1}
          style={{
            width: '100%',
            height: '100%',
            // height: heightPixel(SCREEN_HEIGHT),
          }}
        >
          <View
            style={{
              // flex: 1,
              // justifyContent: 'flex-end',
              marginTop: heightPixel(300),
            }}
          >
            <Image
              source={appIcons.heart}
              style={{
                // top:
                //   Platform.OS == 'android' ? heightPixel(260) : heightPixel(280),
                alignSelf: 'center',
                width: widthPixel(119),
                height: heightPixel(100),
              }}
            />
            <Text style={styles.onboardingHeading}>{'Haveness'}</Text>
            <Text style={[styles.onboardingSubHeading]}>
              {'Lets Find your Real life Friend'}
            </Text>
          </View>
        </ImageBackground>
      </View>
      <Buttons
        onPress={handleNextButton}
        containerStyle={{ position: 'absolute', bottom: heightPixel(80) }}
      >
        {'Get Started'}
      </Buttons>
    </View>
  );
};

export default Splash;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    flex: 1,
    backgroundColor: colors.white,
  },
  skipStyle: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: heightPixel(50),
    // right: widthPixel(30),
    zIndex: 100,
  },
  skipText: {
    // position: 'absolute',
    // bottom: heightPixel(50),
    // fontFamily: fontFamily.appTextMedium,
    fontWeight: '600',
    fontSize: fontPixel(20),
    color: colors.primary,
  },
  dotTopView: {
    position: 'absolute',
    top: '80%',
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    width: widthPixel(10),
    height: heightPixel(10),
    borderRadius: widthPixel(22),
    backgroundColor: colors.white,
    marginHorizontal: widthPixel(5),
  },
  newBtnContsianer: {
    position: 'absolute',
    right: 0,
    left: 0,
    paddingHorizontal: widthPixel(20),
    bottom: heightPixel(20),
  },
  onboardingHeading: {
    // fontFamily: fontFamily.appTextExtraBold,
    fontWeight: '600',
    fontSize: fontPixel(42),
    color: colors.white,
    textAlign: 'center',
    marginTop: heightPixel(76),
  },
  onboardingSubHeading: {
    // fontFamily: fontFamily.appTextRegular,
    fontSize: fontPixel(22),
    fontWeight: '600',
    color: colors.white,
    textAlign: 'center',
    marginTop: heightPixel(16),
    paddingHorizontal: widthPixel(10),
    lineHeight: heightPixel(24),
  },
});
