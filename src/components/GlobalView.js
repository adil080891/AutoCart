import React from 'react';
import { StyleSheet, View, ImageBackground } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RootView from './RootView';
import { colors } from '../services';
import { appImages } from '../services'; // Add this import for your background image

const GlobalView = ({
  children,

  backgroundColor,
  statusBarStyle = 'dark-content',
  noSafeArea = false,
  style,
  noPaddingTop,
}) => {
  const insets = useSafeAreaInsets(); // Get safe area insets for notch handling

  return (
    <RootView
      backgroundColor={backgroundColor || colors.white}
      statusBarStyle={statusBarStyle}
      noSafeArea={true} // Remove safe area since we want full screen
      hideStatusBar={true} // Hide status bar for full screen effect
      style={style}
    >
      {children}
    </RootView>
  );
};

export default GlobalView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    // backgroundColor: 'red',
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  grainContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.6, // High visibility for grain effect
  },
  // Fine grain dots - smallest pattern
  grainDots1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    // Create dot pattern using box-shadow simulation
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 0.5,
    // Multiple shadow layers for grain effect
    elevation: 1,
  },
  // Medium grain dots - offset pattern
  grainDots2: {
    position: 'absolute',
    top: 1,
    left: 1,
    right: -1,
    bottom: -1,
    backgroundColor: 'transparent',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 0.8,
    elevation: 2,
  },
  // Coarse grain - larger pattern
  grainDots3: {
    position: 'absolute',
    top: 2,
    left: 2,
    right: -2,
    bottom: -2,
    backgroundColor: 'transparent',
    shadowColor: '#808080',
    shadowOffset: { width: -1, height: -1 },
    shadowOpacity: 0.06,
    shadowRadius: 1.2,
    elevation: 3,
  },
  // Noise gradient overlay
  noiseOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.8,
  },
  // Cross-hatch gradient
  crossHatch: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.6,
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
    zIndex: 10,
    // paddingTop will be set dynamically based on safe area insets
  },
});
