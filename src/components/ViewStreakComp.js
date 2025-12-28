import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import {
  appIcons,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';

const ViewStreakComp = ({ onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        width: widthPixel(350),
        height: heightPixel(88),
        borderRadius: widthPixel(10),
        borderWidth: 1,
        borderColor: colors.borderColorRed,
        alignSelf: 'center',
        marginTop: heightPixel(10),
        justifyContent: 'center',
        paddingHorizontal: widthPixel(15),
        backgroundColor: colors.white,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            fontSize: fontPixel(20),
            fontFamily: fontFamily.appTextSemiBold,
            color: colors.black,
          }}
        >
          Your Streaks
        </Text>
        <Image
          resizeMode="contain"
          source={appIcons.rightArrow}
          style={{
            width: widthPixel(24),
            height: widthPixel(24),
          }}
        />
      </View>
    </TouchableOpacity>
  );
};

export default ViewStreakComp;

const styles = StyleSheet.create({});
