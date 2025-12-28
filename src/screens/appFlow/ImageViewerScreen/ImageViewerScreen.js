import React, { useRef, useState } from 'react';
import { View, StyleSheet, FlatList, Image, Dimensions } from 'react-native';
import { useRoute } from '@react-navigation/native';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import { appIcons, heightPixel, routes } from '../../../services';

const { width, height } = Dimensions.get('window');

const IMAGE_HEIGHT = heightPixel(500);

const ImageViewerScreen = ({ navigation }) => {
  const route = useRoute();
  const { images = [], startIndex = 0 } = route.params;

  const [currentIndex, setCurrentIndex] = useState(startIndex);

  const viewRef = useRef(({ viewableItems }) => {
    if (viewableItems?.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  });

  return (
    <RootView>
      <HeaderComponent
        onPlaceAdPress={() => navigation.navigate(routes.allImages, { images })}
        leftPress={() => navigation.goBack()}
        title="View All"
        noFilter
        leftIcon={appIcons.cross}
        centerText={`${currentIndex + 1} / ${images.length}`}
      />

      {/* ===== FULL SCREEN CENTERING WRAPPER ===== */}
      <View style={styles.screenCenter}>
        <View style={styles.imageContainer}>
          <FlatList
            data={images}
            horizontal
            pagingEnabled
            initialScrollIndex={startIndex}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            onViewableItemsChanged={viewRef.current}
            getItemLayout={(_, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
            renderItem={({ item }) => (
              <Image source={item} style={styles.image} />
            )}
          />

          {/* ===== DOTS (inside image) ===== */}
          <View style={styles.dotsContainer}>
            {images.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, currentIndex === index && styles.activeDot]}
              />
            ))}
          </View>
        </View>
      </View>
    </RootView>
  );
};

export default ImageViewerScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  screenCenter: {
    flex: 1,
    // bottom: heightPixel(10),
    justifyContent: 'center', // ✅ centers image block vertically
  },

  imageContainer: {
    width,
    height: IMAGE_HEIGHT,
    alignSelf: 'center',
  },

  image: {
    width,
    height: IMAGE_HEIGHT,
    resizeMode: 'cover',
  },

  dotsContainer: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: '#22C55E',
    width: 10,
  },
});
