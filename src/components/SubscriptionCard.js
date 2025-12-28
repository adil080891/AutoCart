import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from './button'; // adjust path if needed
import { colors, heightPixel, widthPixel } from '../services';
// import { colors, heightPixel, widthPixel } from '../services';

const SubscriptionCard = ({
  planName = 'Basic Plan',
  price = '$20/month',
  features = '5 Ads, Standard Support',
  usedAds = 2,
  totalAds = 5,
  onUpgradePress,
  isCurrent = true,
}) => {
  const progressPercent = (usedAds / totalAds) * 100;

  return (
    <View style={styles.container}>
      {/* ===== HEADER ROW ===== */}
      <View style={styles.headerRow}>
        <Text style={styles.planName}>{planName}</Text>

        {isCurrent && (
          <View style={styles.currentBadge}>
            <Text style={styles.currentText}>Current Plan</Text>
          </View>
        )}
      </View>

      {/* ===== PRICE ===== */}
      <Text style={styles.price}>{price}</Text>

      {/* ===== FEATURES ===== */}
      <View style={styles.featureRow}>
        <View style={styles.checkCircle}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.featureText}>{features}</Text>
      </View>

      {/* ===== USAGE LIMITS ===== */}
      <View style={styles.usageHeader}>
        <Text style={styles.usageTitle}>USAGE LIMITS</Text>
        <Text style={styles.usageText}>
          You have {totalAds - usedAds} ads left out of {totalAds}
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
      </View>

      {/* ===== UPGRADE BUTTON ===== */}
      <Button
        containerStyle={styles.upgradeBtn}
        themeColor={'#E5E7EB'}
        style={styles.upgradeText}
        onPress={onUpgradePress}
      >
        Upgrade Plan
      </Button>
    </View>
  );
};

export default SubscriptionCard;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: widthPixel(16),
    marginHorizontal: widthPixel(15),
    marginTop: heightPixel(10),
    marginBottom: heightPixel(10),
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  planName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  currentBadge: {
    backgroundColor: '#E0ECFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  currentText: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: '500',
  },

  price: {
    fontSize: 24,
    fontWeight: '700',
    color: '#22C55E',
    marginTop: 8,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: heightPixel(12),
  },

  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6B7280',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  check: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '700',
  },

  featureText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },

  usageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: heightPixel(18),
  },

  usageTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },

  usageText: {
    fontSize: 12,
    color: '#22C55E',
    fontWeight: '500',
  },

  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#22C55E',
    borderRadius: 3,
  },

  upgradeBtn: {
    marginTop: heightPixel(16),
    borderRadius: 12,
    width: widthPixel(311),
  },

  upgradeText: {
    color: colors.green,
    fontSize: 16,
    fontWeight: '600',
  },
});
