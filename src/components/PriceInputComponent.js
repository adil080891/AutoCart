// components/PriceInputComponent.js
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { appIcons, colors, heightPixel, widthPixel } from '../services';

const PriceInputComponent = ({
  label,
  currency = '€',
  onCurrencyPress,
  amount,
  onAmountChange,
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={styles.row}>
        <TouchableOpacity style={styles.currency} onPress={onCurrencyPress}>
          <Text style={styles.currencyText}>{currency}</Text>
          <Image
            source={appIcons.downIcon}
            style={{
              top: heightPixel(3),
              width: widthPixel(12),
              height: widthPixel(12),
            }}
          />
        </TouchableOpacity>

        <TextInput
          style={styles.amount}
          placeholder="Amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={onAmountChange}
          placeholderTextColor="#9CA3AF"
        />
      </View>
    </View>
  );
};

export default PriceInputComponent;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    marginBottom: heightPixel(20),
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
    color: '#111827',
    fontWeight: '400',
    marginLeft: widthPixel(20),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthPixel(20),
  },
  currency: {
    width: 70,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: 8,
    backgroundColor: '#FFF',
  },
  currencyText: {
    fontSize: 14,
  },
  arrow: {
    color: '#6B7280',
  },
  amount: {
    width: widthPixel(266),
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    backgroundColor: '#FFF',
    color: colors.blackText,
  },
});
