import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { colors, fontFamily, heightPixel, widthPixel } from '../services';

const SelectionComp = ({ item, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        alignSelf: 'center',
        width: widthPixel(313),
        height: heightPixel(72),
        borderRadius: widthPixel(12),
        // borderColor: item?.selected ? colors.textPrimary : colors.headerColor,
        borderColor: item?.selected ? '#E1225B' : colors.textPrimary,
        borderWidth: item?.selected ? 2 : 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: widthPixel(10),
      }}
    >
      <Text
        style={{
          textAlign: 'center',
          fontSize: heightPixel(16),
          fontWeight: item?.selected ? '600' : '400',
          // fontFamily: item?.selected
          //   ? fontFamily.appTextSemiBold
          //   : fontFamily.appTextRegular,
          color: colors.black,
        }}
      >
        {item?.title}
      </Text>
    </Pressable>
  );
};

export default SelectionComp;

const styles = StyleSheet.create({});
