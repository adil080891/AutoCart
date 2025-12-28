import { StyleSheet, Text, View, Modal } from 'react-native';
import React from 'react';
import GlobalView from './GlobalView';
import QuestionHeader from './QuestionHeader';
import { colors, fontFamily, fontPixel, heightPixel } from '../services';
import ShareFeelingInput from './ShareFeelingInput';

const FeelingModal = ({}) => {
  return (
    <Modal
      style={{
        flex: 1,
        backgroundColor: 'red',
      }}
    >
      <GlobalView>
        <QuestionHeader noHi title={'Share your Heart Feelings'} />
        <Text
          style={{
            fontSize: fontPixel(16),
            fontFamily: fontFamily.appTextSemiBold,
            color: colors.black,
            marginTop: heightPixel(10),
            marginLeft: 30,
          }}
        >
          Whats on your hart Today?
        </Text>
        <ShareFeelingInput placeholder={'What’s on your heart today?'} />
        <ShareFeelingInput
          multiline
          placeholder={'It’s safe to express yourself 💕'}
        />
      </GlobalView>
    </Modal>
  );
};

export default FeelingModal;

const styles = StyleSheet.create({});
