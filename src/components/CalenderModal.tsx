import React, { useState, useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';
import { appImages } from '../services';
// import {appImages} from '../assets'; // adjust import

const CalendarModal = ({ visible, onClose, data, setSelectedItem }: any) => {
  //   const [selectedItem, setSelectedItem] = useState<any>(null);

  // ✅ Mark dates from your dataset
  const markedDates = useMemo(() => {
    const marks: any = {};
    data.forEach((item: any) => {
      const dateStr = moment(item.date).format('YYYY-MM-DD');
      marks[dateStr] = {
        marked: true,
        dotColor: 'blue',
        selectedColor: '#d18ce0',
      };
    });
    return marks;
  }, [data]);

  const handleDayPress = (day: any) => {
    const dateStr = day.dateString;
    const found = data.find(
      (item: any) => moment(item.date).format('YYYY-MM-DD') === dateStr,
    );
    if (found) {
      console.log('Found item for date:', found);
      // const { imageUrl, description, title, date } = found;
      setSelectedItem({
        image:
          found?.imageUrl && found.imageUrl !== ''
            ? { uri: found.imageUrl } // 👈 important: wrap in {uri: }
            : appImages.streakImg, // fallback image from local assets
        description: found?.description || '',
        title: found?.title || '',
        date: found?.date || '',
      });
      onClose();
    } else {
      setSelectedItem(null);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerText}>Select a Date</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeBtn}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Calendar */}
          <Calendar
            markedDates={markedDates}
            onDayPress={handleDayPress}
            theme={{
              selectedDayBackgroundColor: '#d18ce0',
              todayTextColor: '#ff6347',
            }}
          />

          {/* {selectedItem && (
            <View style={styles.detailBox}>
              <Image
                source={selectedItem.image}
                style={{ width: 50, height: 50, marginBottom: 8 }}
                resizeMode="contain"
              />
              <Text style={styles.descText}>{selectedItem.description}</Text>
            </View>
          )} */}
        </View>
      </View>
    </Modal>
  );
};

export default CalendarModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    borderRadius: 12,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeBtn: {
    fontSize: 18,
    color: 'red',
  },
  detailBox: {
    marginTop: 16,
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  descText: {
    textAlign: 'center',
  },
});
