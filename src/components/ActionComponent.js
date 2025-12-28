import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { appIcons } from '../services/utilities';
import { widthPixel } from '../services/constants';

const ActionComponent = () => {
  return (
    <View style={styles.actions}>
      <TouchableOpacity
        style={[styles.actionBtn, { backgroundColor: '#EFF6FF' }]}
      >
        <Image
          source={appIcons.call}
          style={{
            width: widthPixel(24),
            height: widthPixel(24),
          }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.actionBtn, { backgroundColor: '#F0FDFA' }]}
      >
        <Image
          source={appIcons.message}
          style={{
            width: widthPixel(24),
            height: widthPixel(24),
          }}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.actionBtn, { backgroundColor: '#FEF2F2' }]}
      >
        <Image
          source={appIcons.bell}
          style={{
            width: widthPixel(24),
            height: widthPixel(24),
          }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ActionComponent;

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
  },

  actionBtn: {
    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 10,
    marginLeft: 8,
  },
});
