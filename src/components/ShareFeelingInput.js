import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { colors, heightPixel, widthPixel } from '../services';

const ShareFeelingInput = ({
  multiline,
  onChangeText,
  value,
  placeholder,
  onImagePress,
  showImageIcon = false,
  showCharacterCount = false,
  maxLength = 300,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        multiline={multiline}
        onChangeText={onChangeText}
        placeholderTextColor={colors.lightText}
        value={value}
        maxLength={maxLength}
        style={[
          styles.textInput,
          {
            minHeight: multiline ? heightPixel(100) : heightPixel(44),
            paddingRight: showImageIcon ? widthPixel(50) : widthPixel(15),
          },
        ]}
      />
      {showImageIcon && (
        <TouchableOpacity style={styles.imageIcon} onPress={onImagePress}>
          <Text style={styles.imageIconText}>📷</Text>
        </TouchableOpacity>
      )}
      {showCharacterCount && (
        <View style={styles.characterCountContainer}>
          <Text style={styles.characterCount}>
            {value?.length || 0}/{maxLength}
          </Text>
        </View>
      )}
    </View>
  );
};

export default ShareFeelingInput;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignSelf: 'center',
    marginTop: 10,
    width: widthPixel(318),
  },
  textInput: {
    paddingLeft: widthPixel(15),
    backgroundColor: colors.inputColor,
    borderWidth: 1,
    borderColor: colors.borderColorRed,
    borderRadius: 12,
  },
  imageIcon: {
    position: 'absolute',
    right: widthPixel(10),
    top: '50%',
    transform: [{ translateY: -12 }],
    padding: widthPixel(8),
    borderRadius: widthPixel(15),
    backgroundColor: colors.lightGray,
  },
  imageIconText: {
    fontSize: widthPixel(16),
  },
  characterCountContainer: {
    position: 'absolute',
    bottom: heightPixel(5),
    right: widthPixel(10),
  },
  characterCount: {
    fontSize: widthPixel(12),
    color: colors.gray,
    fontFamily: 'System',
  },
});
