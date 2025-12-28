import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';
import { appIcons } from '../services';

const AppHeader = ({
  title,
  showBackButton = false,
  onBackPress,
  rightIcon,
  onRightPress,
  rightText,
  backgroundColor,
  titleColor = colors.black,
  iconColor = colors.black,
  noSafeArea = false,
  style,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          // backgroundColor: colors.newPrimary
        },
        !noSafeArea && { paddingTop: insets.top },
        style,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.leftSection}>
          {showBackButton && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBackPress}
              // hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Image
                resizeMode="contain"
                source={appIcons.backIcon}
                style={[styles.backIcon]}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.centerSection}>
          <Text style={[styles.title, { color: titleColor }]} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <View style={styles.rightSection}>
          {rightIcon && (
            <TouchableOpacity
              style={styles.rightButton}
              onPress={onRightPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={[styles.rightIcon, { color: iconColor }]}>
                {rightIcon}
              </Text>
            </TouchableOpacity>
          )}
          {rightText && (
            <TouchableOpacity
              style={styles.rightButton}
              onPress={onRightPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={[styles.rightText, { color: iconColor }]}>
                {rightText}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    zIndex: 1000,
  },
  content: {
    // backgroundColor: 'red',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(15),
    minHeight: heightPixel(60),
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  backButton: {
    padding: widthPixel(5),
  },
  backIcon: {
    width: widthPixel(18),
    height: heightPixel(14),
    // fontSize: fontPixel(24),
    // fontFamily: fontFamily.appTextBold,
  },
  title: {
    fontSize: fontPixel(18),
    // fontFamily: fontFamily.appTextBold,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  rightButton: {
    padding: widthPixel(5),
  },
  rightIcon: {
    fontSize: fontPixel(20),
    fontFamily: fontFamily.appTextBold,
  },
  rightText: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
  },
});

export default AppHeader;
