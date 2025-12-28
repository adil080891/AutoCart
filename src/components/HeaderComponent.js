import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
  StatusBar,
} from 'react-native';
import { heightPixel, widthPixel } from '../services/constants';
import { appIcons, colors, fontFamily } from '../services/utilities';

const HeaderComponent = ({
  leftIcon,
  leftPress,
  noFilter,
  onPlaceAdPress,
  onFilterPress,
  title,
  centerIcon,
  centerText,
  noRight,
  noLeft,
}) => {
  return (
    <View style={styles.wrapper}>
      {/* Status Bar Space */}
      <StatusBar barStyle="dark-content" />
      <View style={styles.statusBarSpace} />

      <View style={styles.container}>
        {/* ================= LEFT ================= */}

        {noLeft ? (
          <View
            style={{
              width: widthPixel(24),
              height: widthPixel(24),
            }}
          ></View>
        ) : leftIcon ? (
          <TouchableOpacity onPress={leftPress}>
            <Image
              source={typeof leftIcon === 'string' ? leftIcon : appIcons.cross}
              style={{
                width: widthPixel(24),
                height: widthPixel(24),
              }}
            />
          </TouchableOpacity>
        ) : (
          <View style={styles.leftContainer}>
            {/* LOGO IMAGE (replace source later) */}
            <Image
              source={appIcons.headerLogo}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        )}
        {centerText && (
          <Text
            style={{
              fontSize: 20,
              fontWeight: '600',
            }}
          >
            {centerText}
          </Text>
        )}
        {/* ================= RIGHT ================= */}
        {!noRight ? (
          <View style={styles.rightContainer}>
            <TouchableOpacity
              style={styles.placeAdButton}
              onPress={onPlaceAdPress}
              //   onPress={() => console.log('sdfsd')}
              //   activeOpacity={0.8}
            >
              {title ? (
                <Text style={styles.titleText}>{title}</Text>
              ) : (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={styles.placeAdText}>Place Ad</Text>

                  <Image
                    source={appIcons.adPlus}
                    style={{
                      width: widthPixel(14),
                      height: widthPixel(14),
                    }}
                  />
                </View>
              )}
            </TouchableOpacity>

            {!noFilter && (
              <TouchableOpacity
                style={{
                  marginLeft: widthPixel(20),
                }}
                onPress={onFilterPress}
              >
                {/* FILTER ICON (replace source later) */}
                <Image
                  source={appIcons.filters}
                  style={styles.filterIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View
            style={{
              width: widthPixel(24),
              height: widthPixel(24),
            }}
          ></View>
        )}
      </View>
    </View>
  );
};

export default HeaderComponent;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#F9FAFB',
  },

  statusBarSpace: {
    height: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight + 5,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(14),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  /* LEFT */
  leftContainer: {
    flex: 1,
  },

  logo: {
    width: widthPixel(83),
    height: heightPixel(26),
  },

  subtitle: {
    fontSize: 10,
    fontFamily: fontFamily.appTextRegular,
    color: '#6B7280',
    marginTop: 4,
    letterSpacing: 0.6,
  },

  /* RIGHT */
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-around',
  },

  placeAdButton: {
    // marginRight: widthPixel(20),
    width: widthPixel(81),
    height: heightPixel(23),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.green,
    paddingHorizontal: widthPixel(5),
    // paddingVertical: heightPixel(10),
    borderRadius: 4,
    // marginRight: widthPixel(12),
  },

  placeAdText: {
    fontSize: 14,
    fontFamily: fontFamily.appTextRegular,
    color: colors.white,
    marginRight: 6,
  },
  titleText: {
    textAlign: 'center',
    fontSize: 14,
    // fontFamily: fontFamily.appTextRegular,
    fontWeight: '600',
    color: colors.white,
  },

  plusText: {
    fontSize: 20,
    color: colors.white,
    fontWeight: '600',
  },

  filterIcon: {
    width: 26,
    height: 26,
    tintColor: '#9CA3AF',
  },
});
