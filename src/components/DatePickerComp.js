import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import {
  appIcons,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';

const DatePickerComp = ({ open, setOpen, date, setDate, onConfirm }) => {
  return (
    <View>
      <DatePicker
        // locale="en-GB"
        // is24hourSource="locale"
        textColor={colors.darkGray}
        open={open}
        mode="date"
        date={date}
        theme="light"
        onDateChange={setDate}
        modal
        maximumDate={new Date()} // ✅ Disables future dates
        onConfirm={onConfirm}
        onCancel={() => setOpen(false)}
      />
    </View>
  );
};

export default DatePickerComp;

const styles = StyleSheet.create({});
