import React from 'react';
import {
  View,
  StatusBar,
  Platform,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../services';

const RootView = ({
  children,
  barStyle,
  backgroundColor = colors.white,
  // statusBarStyle = 'dark-content',
  statusBarBackgroundColor = '#F9FAFB',
  // noSafeArea = false,
  style,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor }, style]}>
      <StatusBar
        barStyle={barStyle || 'dark-content'}
        // backgroundColor={statusBarBackgroundColor || backgroundColor || 'red'}
        backgroundColor={statusBarBackgroundColor || '#F9FAFB'}
        translucent={Platform.OS === 'android'}
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default RootView;
