// components/ImageUploadComponent.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ImageUploadComponent = ({ label, info, onPress }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      {info && <Text style={styles.info}>{info}</Text>}

      <TouchableOpacity style={styles.box} onPress={onPress}>
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ImageUploadComponent;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    color: '#111827',
    fontWeight: '500',
  },
  info: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  box: {
    width: 72,
    height: 72,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  plus: {
    fontSize: 28,
    color: '#9CA3AF',
  },
});
