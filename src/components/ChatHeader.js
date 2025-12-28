import {
  Image,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {
  appIcons,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ChatHeader = ({
  isback,
  onPressBack,
  isImage,
  title,
  noHi,
  noTopPadding,
  backgroundColor,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingTop: !noTopPadding
          ? Platform.OS === 'ios'
            ? insets.top - 30
            : insets.top + heightPixel(20)
          : 0,
        // backgroundColor: backgroundColor || colors.newPrimary,
      }}
    >
      {!noHi && (
        <Text
          style={{
            fontSize: fontPixel(22),
            fontFamily: fontFamily.appTextBold,
            color: colors.black,
            textAlign: 'center',
          }}
        >
          Hi There!
        </Text>
      )}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          // justifyContent: 'center',
          alignItems: 'center',
          paddingRight: widthPixel(20),
        }}
      >
        <View
          style={{
            paddingBottom: heightPixel(10),
            width: widthPixel(40),
          }}
        >
          <Pressable
            onPress={onPressBack}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-start',
              //   backgroundColor: 'red',
              paddingLeft: widthPixel(20),
            }}
          >
            {isback && (
              <Image
                resizeMode="contain"
                source={appIcons.backIcon}
                style={{
                  // paddingBottom: heightPixel(10),
                  //   backgroundColor: colors.white,
                  height: widthPixel(20),
                  width: widthPixel(20),
                  marginRight: widthPixel(10),
                  //   borderRadius: widthPixel(40),
                }}
              />
            )}
            {isImage && (
              <Image
                resizeMode="contain"
                source={isImage}
                style={{
                  // paddingBottom: heightPixel(10),
                  backgroundColor: colors.white,
                  height: widthPixel(40),
                  width: widthPixel(40),
                  borderRadius: widthPixel(40),
                }}
              />
            )}
          </Pressable>
        </View>
        <Text
          style={{
            marginTop: heightPixel(10),
            marginBottom: heightPixel(10),
            alignSelf: 'center',
            fontSize: fontPixel(18),
            fontWeight: 'bold',
            // fontFamily: fontFamily.appTextBold,
            color: colors.black,
            textAlign: 'center',
          }}
        >
          {title}
        </Text>
        <View
          style={{
            width: widthPixel(40),
            height: widthPixel(40),
            borderRadius: widthPixel(20),
            // backgroundColor: 'red',
          }}
        ></View>
      </View>
    </View>
  );
};

export default ChatHeader;

const styles = StyleSheet.create({});
