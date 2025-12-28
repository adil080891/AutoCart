// components/InputComponent.js
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, widthPixel } from '../services';

const AppInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[styles.input, multiline && styles.textArea]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        multiline={multiline}
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
};

export default AppInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginLeft: widthPixel(20),
    fontSize: 16,
    marginBottom: 6,
    color: '#111827',
    fontWeight: '400',
  },
  input: {
    alignSelf: 'center',
    width: widthPixel(343),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    backgroundColor: '#FFF',
    color: colors.blackText,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
});
