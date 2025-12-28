// components/DropdownComponent.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { appIcons, colors, widthPixel } from '../services'; // replace path

const DropdownComponent = ({ label, value, onPress, icon }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TouchableOpacity style={styles.dropdown} onPress={onPress}>
        <Text style={styles.value}>
          <Text style={{ bottom: 2 }}>{icon} </Text>{' '}
          {value || 'Select Category'}
        </Text>

        <Image
          source={appIcons.downIcon}
          style={{
            width: widthPixel(16),
            height: widthPixel(16),
          }}
        />
      </TouchableOpacity>
    </View>
  );
};

export default DropdownComponent;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#111827',
    fontWeight: '400',
    marginLeft: widthPixel(20),
  },
  dropdown: {
    width: widthPixel(343),
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
  },
  value: {
    fontSize: 14,
    color: colors.blackText,
  },
  arrow: {
    fontSize: 16,
    color: '#6B7280',
  },
});
