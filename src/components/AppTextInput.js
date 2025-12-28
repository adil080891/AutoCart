import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  appIcons,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';

const AppTextInput = ({
  title,
  value,
  onChangeText,
  rightIcon,
  rightPress,
  secureTextEntry,
  editable,
  inputPress,
  disabled,
  keyboardType = 'default',
}) => {
  return (
    <View style={{}}>
      {title && (
        <Text
          style={{
            marginTop: heightPixel(10),
            paddingLeft: widthPixel(10),
            fontSize: fontPixel(14),
            fontFamily: fontFamily.appTextSemiBold,
            color: colors.black,
          }}
        >
          {' '}
          {title}
        </Text>
      )}
      <Pressable
        onPress={inputPress}
        // onPress={() => console.log('pressed')}
        disabled={disabled}
        style={{
          // backgroundColor: 'red',
          zIndex: 1111,
          marginTop: heightPixel(5),
          alignSelf: 'center',
          width: widthPixel(347),
          height: heightPixel(56),
          borderRadius: widthPixel(8),
          // borderColor: colors.primary,
          // backgroundColor: 'red',
          borderColor: '#A6A6A6',
          borderWidth: 1.5,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: widthPixel(10),
          // backgroundColor: colors.white,
        }}
      >
        {inputPress ? (
          <Text
            style={{
              fontSize: fontPixel(16),
              color: colors.black,
              fontFamily: fontFamily.appTextRegular,
              // backgroundColor: 'red',
            }}
          >
            {value}
          </Text>
        ) : (
          <TextInput
            // autoCapitalize="none"
            keyboardType={keyboardType}
            // keyboardType={'email-address'}
            editable={editable}
            secureTextEntry={secureTextEntry}
            value={value}
            onChangeText={onChangeText}
            placeholder={title}
            placeholderTextColor={'rgb(131, 126, 130)'}
            style={{
              flex: 1,
              height: '100%',
              fontSize: fontPixel(16),
              color: colors.black,
              fontFamily: fontFamily.appTextRegular,
              // backgroundColor: 'red',
            }}
          />
        )}

        {rightIcon && (
          <TouchableOpacity
            style={{
              width: widthPixel(35),
              // backgroundColor: 'blue',
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={rightPress}
          >
            <Image
              style={{
                width: widthPixel(16),
                height: heightPixel(16),
                resizeMode: 'contain',
                tintColor: colors.black,
              }}
              source={rightIcon}
            />
          </TouchableOpacity>
        )}
      </Pressable>
    </View>
  );
};

export default AppTextInput;

const styles = StyleSheet.create({});
