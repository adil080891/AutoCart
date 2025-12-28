import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { heightPixel, widthPixel } from '../services/constants';

const StatComponent = ({ icon, value }) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <Image
        source={icon}
        style={{
          width: widthPixel(16),
          height: heightPixel(16),
          marginRight: widthPixel(5),
        }}
      />
      <Text style={styles.stat}>{value}</Text>
    </View>
  );
};

export default StatComponent;

const styles = StyleSheet.create({
  stat: {
    marginRight: 14,
    fontWeight: '400',
    color: '#6B7280',
  },
});
