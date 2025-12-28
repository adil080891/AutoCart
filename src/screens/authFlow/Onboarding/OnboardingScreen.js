import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  FlatList,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  appIcons,
  colors,
  fontFamily,
  heightPixel,
  routes,
  widthPixel,
} from '../../../services';

const { width, height } = Dimensions.get('window');

/* ================= DATA ================= */

const slides = [
  {
    id: '1',
    image: appIcons.samplePic1,
    title: 'Easy way to buy your dream car',
    subtitle:
      'By using the car, you can move quickly from one place to another in your daily life.',
  },
  {
    id: '2',
    image: appIcons.samplePic1,
    title: 'Choose your favorite car',
    subtitle:
      'Browse a wide range of cars and select the one that suits you best.',
  },
  {
    id: '3',
    image: appIcons.samplePic1,
    title: 'Fast & secure process',
    subtitle: 'Complete your purchase easily with a fast and secure process.',
  },
];

/* ================= SCREEN ================= */

const OnboardingScreen = ({ navigation }) => {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  });

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      // Navigate to next screen
      navigation.replace(routes.drawer);
    }
  };

  const renderItem = ({ item }) => (
    <ImageBackground
      source={item.image}
      resizeMode="cover"
      style={styles.background}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </ImageBackground>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={'dark-content'}
        translucent={true}
        hidden
        // showHideTransition={'fade'}
      />
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
      />

      {/* ================= DOTS + NEXT ================= */}
      <View style={styles.bottomContainer}>
        <View></View>
        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          ))}
        </View>

        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  background: {
    width,
    // height,
    height: '100%',
    justifyContent: 'flex-start',
  },

  content: {
    marginTop: heightPixel(160),
    paddingHorizontal: widthPixel(24),
  },

  title: {
    fontFamily: fontFamily.appTextSemiBold,
    fontSize: 41,
    color: colors.blackText,
    lineHeight: 48,
    marginBottom: heightPixel(12),
  },

  subtitle: {
    fontSize: 14,
    fontFamily: fontFamily.appTextRegular,
    color: colors.blackText,
    lineHeight: 20,
    width: widthPixel(240),
  },

  bottomContainer: {
    position: 'absolute',
    bottom: heightPixel(70),
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: widthPixel(30),
  },

  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green,
    marginHorizontal: 4,
  },

  activeDot: {
    width: 24,
    backgroundColor: colors.green, // green active dot
  },

  nextText: {
    fontSize: 16,
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.green,
  },
});
