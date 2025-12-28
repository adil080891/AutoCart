import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { appIcons, colors, heightPixel, widthPixel } from '../services';

const MoodComp = ({ onPress, item, isTrue }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        height: heightPixel(40),
        paddingHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        backgroundColor: isTrue ? colors.newButton : colors.moodDisable,
        alignSelf: 'center',
        borderRadius: 20,
      }}
    >
      <Image
        source={item?.image}
        style={{
          marginRight: widthPixel(10),
          width: widthPixel(14),
          height: widthPixel(14),
        }}
      />
      <Text>{item?.title}</Text>
    </TouchableOpacity>
  );
};

export default MoodComp;

const styles = StyleSheet.create({});
