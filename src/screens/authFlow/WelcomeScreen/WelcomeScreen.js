import { Image, StyleSheet } from 'react-native';
import React, { useRef } from 'react';
import { appIcons, heightPixel, routes, widthPixel } from '../../../services';
import RootView from '../../../components/RootView';

const WelcomeScreen = ({ navigation }) => {
  const timeoutRef = useRef(null);

  React.useEffect(() => {
    setTimeout(() => {
      navigation.navigate(routes.onBoarding);
    }, 1000);
  }, []);
  return (
    <RootView barStyle={'light-content'} style={styles.container}>
      <Image source={appIcons.mainLogo} style={styles.heartIcon} />
    </RootView>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    width: widthPixel(271),
    height: heightPixel(235),
  },
});
