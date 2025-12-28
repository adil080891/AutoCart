import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import {
  View,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { routes } from '../services';

const { width } = Dimensions.get('window');

const CarImageSlider = ({ images }) => {
  const navigation = useNavigation();
  const [activeIndex, setActiveIndex] = useState(0);
  const viewRef = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  });

  return (
    <View>
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        onViewableItemsChanged={viewRef.current}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() =>
              navigation.navigate(routes.imageViewer, {
                images,
                startIndex: index,
              })
            }
          >
            <Image source={item} style={styles.image} />
          </Pressable>
        )}
      />

      {/* Dots */}
      <View style={styles.dots}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

export default CarImageSlider;

const styles = StyleSheet.create({
  image: {
    width: width,
    height: 356,
  },
  dots: {
    position: 'absolute',
    bottom: 12,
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
  },
});
