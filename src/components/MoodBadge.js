import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { appIcons, colors, heightPixel, widthPixel } from '../services';

const MoodBadge = ({ item, disabled, onPress, selected }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        width: selected ? widthPixel(99) : widthPixel(71),
        height: selected ? heightPixel(87) : heightPixel(66),
        backgroundColor: selected ? colors.borderColorRed : colors.moodInnder,
        // backgroundColor: '#F8C5D7A8',
        borderWidth: 1,
        borderColor: colors.borderColorRed,
        borderRadius: widthPixel(8),
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Image
        resizeMode="contain"
        source={item?.icon}
        style={{
          width: widthPixel(32),
          height: heightPixel(32),
        }}
      />
    </Pressable>
  );
};

export default MoodBadge;

const styles = StyleSheet.create({});
