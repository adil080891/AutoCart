import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Pressable,
} from 'react-native';
import moment from 'moment';
import {
  appIcons,
  colors,
  fontFamily,
  heightPixel,
  widthPixel,
} from '../services';
import ActionComponenet from '../components/ActionComponent';
const { width } = Dimensions.get('window');

/* ================= COMPONENT ================= */

const AdComponent = ({ ad, onPress, onPressImage }) => {
  const [mainImage, setMainImage] = useState(ad?.images[0]);

  return (
    <Pressable onPress={onPress} style={styles.card}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.userRow}>
          <View
            style={{
              padding: 1.5,
              borderWidth: 1,
              borderColor: colors.green,
              borderRadius: 100,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 10,
            }}
          >
            <Image
              source={
                typeof ad.user.image === 'string' &&
                ad.user.image.startsWith('http')
                  ? { uri: ad.user.image }
                  : ad.user.image
              }
              style={styles.avatar}
            />
          </View>

          <View style={styles.userInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.userName}>{ad.user.name}</Text>
              {ad.user.verified && (
                <Image
                  source={appIcons.verify}
                  style={{
                    width: widthPixel(16),
                    height: widthPixel(16),
                  }}
                />
              )}
            </View>
            <Text style={styles.time}>{moment(ad.createdAt).fromNow()}</Text>
          </View>
        </View>

        <View
          style={[
            styles.badge,
            ad.sellerType == 'Trade Seller'
              ? styles.tradeBadge
              : styles.privateBadge,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              {
                color: ad.sellerType !== 'Trade Seller' ? '#15803D' : '#1D4ED8',
              },
            ]}
          >
            {ad.sellerType}
          </Text>
        </View>
      </View>

      {/* ================= MAIN IMAGE ================= */}

      <Image
        source={
          typeof mainImage === 'string' && mainImage.startsWith('http')
            ? { uri: mainImage }
            : mainImage
        }
        style={styles.mainImage}
      />

      {/* ================= THUMBNAILS ================= */}
      <View style={styles.thumbRow}>
        {ad.images.slice(0, 3).map((img, index) => {
          const remaining = ad.images.length - 3;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => {
                if (index !== 2) {
                  setMainImage(img);
                } else {
                  onPressImage();
                }
              }}
              activeOpacity={0.8}
            >
              <Image
                source={
                  typeof img === 'string' && img.startsWith('http')
                    ? { uri: img }
                    : img
                }
                style={styles.thumb}
              />

              {index === 2 && remaining > 0 && (
                <View style={styles.overlay}>
                  <Text style={styles.overlayText}>+{remaining}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ================= CONTENT ================= */}
      <Text style={styles.carName}>{ad.title}</Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          marginTop: heightPixel(4),
        }}
      >
        <Image
          source={appIcons.location}
          style={{
            width: widthPixel(24),
            height: widthPixel(24),
          }}
        />
        <Text style={styles.location}>{ad.location}</Text>
      </View>

      {/* ================= STATS ================= */}
      <View style={styles.statsRow}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Image
            source={appIcons.view}
            style={{
              width: widthPixel(16),
              height: heightPixel(16),
              marginRight: widthPixel(5),
            }}
          />
          <Text style={styles.stat}>{ad.views}k</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Image
            source={appIcons.likes}
            style={{
              width: widthPixel(16),
              height: heightPixel(16),
              marginRight: widthPixel(5),
            }}
          />
          <Text style={styles.stat}>{ad.likes}k</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Image
            source={appIcons.shares}
            style={{
              width: widthPixel(16),
              height: heightPixel(16),
              marginRight: widthPixel(5),
            }}
          />
          <Text style={styles.stat}>{ad.shares}k</Text>
        </View>
      </View>

      <Text style={styles.description}>{ad.description}</Text>

      {/* ================= PRICE ================= */}
      <View style={styles.priceRow}>
        <View>
          <Text style={styles.price}>${ad.price}</Text>
          <Text style={styles.installment}>From ${ad.installment}/mo</Text>
        </View>
        <ActionComponenet />
      </View>
    </Pressable>
  );
};

export default AdComponent;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 3,
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: widthPixel(48),
    height: widthPixel(48),
    // borderRadius: 24,
  },

  userInfo: {
    justifyContent: 'center',
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  userName: {
    color: colors.blackText,
    fontSize: 16,
    fontWeight: '400',
    // fontFamily: fontFamily.appTextItalic,
    // fontFamily: 'SourceSansPro-Bold',
    marginRight: widthPixel(5),
  },

  verified: {
    marginLeft: 6,
    color: '#22C55E',
    fontWeight: '700',
  },

  time: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
    fontWeight: '400',
  },

  badge: {
    paddingHorizontal: 5,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
  },

  tradeBadge: {
    borderRadius: 4,
    width: widthPixel(86),
    height: heightPixel(34),
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
  },

  privateBadge: {
    borderRadius: 4,
    width: widthPixel(86),
    height: heightPixel(34),
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0FDF4',
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#2563EB',
  },

  /* IMAGES */
  mainImage: {
    width: '100%',
    height: 224,
    borderRadius: 12,
    marginTop: 12,
  },

  thumbRow: {
    flexDirection: 'row',
    marginTop: 8,
    justifyContent: 'space-between',
  },

  thumb: {
    // width: (width - 64) / 3,
    // height: 70,
    width: widthPixel(103),
    height: widthPixel(103),
    borderRadius: 8,
    marginRight: 6,
  },

  overlay: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },

  overlayText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  /* CONTENT */
  carName: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.blackText,
    marginTop: 14,
  },

  location: {
    color: '#6B7280',
    // marginTop: 4,
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 10,
  },

  stat: {
    marginRight: 14,
    fontWeight: '600',
    color: '#6B7280',
  },

  description: {
    marginTop: 8,
    color: '#6B7280',
    lineHeight: 20,
  },

  priceRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#22C55E',
  },

  installment: {
    color: '#9CA3AF',
    fontSize: 12,
  },

  actions: {
    flexDirection: 'row',
  },

  actionBtn: {
    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 10,
    marginLeft: 8,
  },
});
