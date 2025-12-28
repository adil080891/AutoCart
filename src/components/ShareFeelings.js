import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { appImages, colors, heightPixel, widthPixel } from '../services';

const ShareFeelings = () => {
  return (
    <Pressable
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: heightPixel(10),
      }}
    >
      <Image
        resizeMode="contain"
        source={appImages.girl1}
        style={{
          backgroundColor: colors.white,
          width: widthPixel(35),
          height: widthPixel(35),
          borderRadius: widthPixel(20),
        }}
      />
      <View
        style={{
          marginLeft: widthPixel(10),
          // backgroundColor: 'red',
          width: widthPixel(300),
          height: heightPixel(40),
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: widthPixel(20),
          //   alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            paddingLeft: widthPixel(15),
            color: colors.lightText,
          }}
        >
          Share your Heart Feelings
        </Text>
      </View>
    </Pressable>
  );
};

export default ShareFeelings;

const styles = StyleSheet.create({});
