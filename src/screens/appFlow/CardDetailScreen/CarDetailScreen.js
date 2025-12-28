import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import React, { useState } from 'react';
import HeaderComponent from '../../../components/HeaderComponent';
import CarImageSlider from '../../../components/CarImageSlider';
import StatComponent from '../../../components/StatComponent';
import {
  appIcons,
  fontFamily,
  widthPixel,
  heightPixel,
  colors,
} from '../../../services';
import ActionComponent from '../../../components/ActionComponent';
import VideoStoryModal from '../../../components/VideoStoryModal';

const CarDetailScreen = ({ route, navigation }) => {
  const car = route?.params?.item;
  const [storyVisible, setStoryVisible] = useState(false);
  const [onlyVideos, setOnlyVideos] = useState([
    {
      uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      uri: 'https://www.w3schools.com/html/movie.mp4',
    },
    {
      uri: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    },
  ]);
  //   const sampleVideos = [
  //   {
  //     uri: 'https://www.w3schools.com/html/mov_bbb.mp4',
  //   },
  //   {
  //     uri: 'https://www.w3schools.com/html/movie.mp4',
  //   },
  //   {
  //     uri: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  //   },
  // ];
  return (
    <View style={styles.container}>
      <HeaderComponent
        leftIcon
        noFilter
        leftPress={() => navigation.goBack()}
        title={'View Story'}
        onPlaceAdPress={() => setStoryVisible(true)}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Images */}
        <CarImageSlider images={car.images} />

        {/* Title + Stats */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <Text style={styles.title}>{car.title}</Text>
            <View style={styles.stats}>
              {/* <Text style={styles.stat}>👁 {car.views}k</Text> */}
              <StatComponent icon={appIcons.view} value={car.views} />
              <StatComponent icon={appIcons.likes} value={car.likes} />
              <StatComponent icon={appIcons.shares} value={car.shares} />
            </View>
          </View>

          {/* <Text style={styles.location}>📍 {car.location}</Text> */}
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
                marginRight: widthPixel(5),
              }}
            />
            <Text style={styles.location}>{car.location}</Text>
          </View>
        </View>

        {/* Price + Contact */}

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.price}>${car.price}</Text>
          </View>
          <ActionComponent />
        </View>

        {/* Second Attachment */}
        <View style={styles.infoGrid}>
          {[
            { label: '2024', icon: appIcons.calendar },
            { label: '80,000', icon: appIcons.speed },
            { label: 'Petrol', icon: appIcons.patrol },
            { label: 'Automatic', icon: appIcons.transmission },
          ].map((i, idx) => (
            <View key={idx} style={styles.infoBox}>
              <Image
                source={i.icon}
                style={{
                  width: widthPixel(24),
                  height: widthPixel(24),
                }}
              />
              <Text style={styles.infoText}>{i.label}</Text>
            </View>
          ))}
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{car.description}</Text>
        </View>

        {/* Third Attachment */}
        {/* <View style={styles.specs}>
          <Spec label="Make" value="BMW" />
          <Spec label="Model" value="520 M Sports" />
          <Spec label="Seats" value="05" />
          <Spec label="Color" value="White" />
          <Spec label="Door" value="04" />
          <Spec label="Trim" value="---" />
        </View> */}
        <FlatList
          style={{ left: widthPixel(30) }}
          contentContainerStyle={{
            columnGap: widthPixel(30),
            flexWrap: 'wrap',
          }}
          data={[
            { label: 'Make', value: 'BMW' },
            { label: 'Model', value: '520 M Sports' },
            { label: 'Seats', value: '05' },
            { label: 'Color', value: 'White' },
            { label: 'Door', value: '04' },
            { label: 'Trim', value: '---' },
          ]}
          numColumns={3}
          renderItem={({ item }) => (
            <Spec label={item.label} value={item.value} />
          )}
        />

        {/* User */}
        <View style={styles.userRow}>
          <Image source={car.user.image} style={styles.avatar} />
          <View>
            <Text style={styles.userName}>{car.user.name}</Text>
            <Text style={styles.userType}>{car.sellerType}</Text>
          </View>
          <Text style={styles.posted}>Posted just now</Text>
        </View>

        {/* Report */}
        <View style={styles.reportBtn}>
          <Text style={styles.reportText}>Report Ad</Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
      <VideoStoryModal
        leftPress={() => setStoryVisible(false)}
        visible={storyVisible}
        onClose={() => setStoryVisible(false)}
        videos={!onlyVideos ? [] : onlyVideos}
      />
    </View>
  );
};

export default CarDetailScreen;

/* ===== Small Component ===== */
const Spec = ({ label, value }) => (
  <View style={styles.specItem}>
    <Text style={styles.specLabel}>{label}</Text>
    <Text style={styles.specValue}>{value}</Text>
  </View>
);

/* ===== Styles ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // marginBottom: heightPixel(60),
  },

  section: {
    padding: widthPixel(16),
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.blackText,
    // fontFamily: fontFamily.appTextBold,
  },

  stats: {
    flexDirection: 'row',
  },

  stat: {
    marginLeft: 12,
    color: '#6B7280',
  },

  location: {
    color: '#6B7280',
    // marginTop: 6,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: widthPixel(15),
    alignItems: 'center',
  },

  price: {
    fontSize: 22,
    color: '#22C55E',
    fontWeight: '700',
  },

  installment: {
    color: '#9CA3AF',
  },

  actions: {
    flexDirection: 'row',
  },

  iconBtn: {
    backgroundColor: '#F3F4F6',
    padding: 10,
    borderRadius: 10,
    marginLeft: 8,
  },

  infoGrid: {
    marginTop: heightPixel(10),
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },

  infoBox: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 15,
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    width: widthPixel(76),
    height: heightPixel(80),
  },

  infoText: {
    marginTop: 6,
    color: '#6B7280',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },

  description: {
    color: '#6B7280',
    lineHeight: 20,
  },

  specs: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
  },

  specItem: {
    width: '33%',
    marginBottom: 14,
  },

  specLabel: {
    color: colors.blackText,
    fontWeight: '600',
  },

  specValue: {
    fontWeight: '400',
    color: '#9CA3AF',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
  },

  userName: {
    fontWeight: '700',
  },

  userType: {
    fontSize: 12,
    color: '#22C55E',
  },

  posted: {
    marginLeft: 'auto',
    color: '#9CA3AF',
    fontSize: 12,
  },

  reportBtn: {
    margin: 16,
    borderWidth: 1,
    borderColor: '#EF4444',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  reportText: {
    color: '#EF4444',
    fontWeight: '700',
  },
});
