// components/CategoryModal.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const categories = [
  { id: 'cars', label: 'Cars', icon: '🚗' },
  { id: 'motorbikes', label: 'Motorbikes', icon: '🏍️' },
  { id: 'car_parts', label: 'Car Parts', icon: '🛞' },
  { id: 'vans', label: 'Van & Light Commercials', icon: '🚐' },
  { id: 'extras', label: 'Car Extras', icon: '🧰' },
  { id: 'buses', label: 'Coaches and Buses', icon: '🚌' },
  { id: 'modified', label: 'Modified Cars', icon: '⚙️' },
  { id: 'bike_extras', label: 'Motorbike Extras', icon: '🪖' },
  { id: 'vintage', label: 'Vintage Cars', icon: '🚙' },
  { id: 'breaking', label: 'Breaking and Repairables', icon: '🔧' },
  { id: 'rally', label: 'Rally Cars', icon: '🏁' },
  { id: 'trucks', label: 'Trucks', icon: '🚚' },
  { id: 'vintage_bikes', label: 'Vintage Bikes', icon: '🏍️' },
];

const CategoryModal = ({ visible, selectedCategory, onSelect, onClose }) => {
  const renderItem = ({ item }) => {
    const isSelected = selectedCategory?.id === item.id;

    return (
      <TouchableOpacity
        style={[styles.row, isSelected && styles.selectedRow]}
        onPress={() => {
          onSelect(item);
          onClose();
        }}
      >
        <View style={styles.left}>
          <Text style={styles.icon}>{item.icon}</Text>
          <Text style={styles.label}>{item.label}</Text>
        </View>

        {isSelected && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <FlatList
            data={categories}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </View>
    </Modal>
  );
};

export default CategoryModal;
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000040',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 12,
    maxHeight: '85%',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },

  selectedRow: {
    borderWidth: 1,
    borderColor: '#22C55E',
    borderRadius: 12,
    marginHorizontal: 12,
    marginVertical: 4,
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    fontSize: 22,
    marginRight: 14,
  },

  label: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },

  check: {
    fontSize: 18,
    color: '#22C55E',
    fontWeight: '700',
  },
});
