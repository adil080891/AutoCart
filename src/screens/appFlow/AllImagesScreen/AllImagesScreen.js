import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import { routes } from '../../../services';

const { width } = Dimensions.get('window');

const NUM_COLUMNS = 3;
const GAP = 10;
const IMAGE_SIZE = (width - GAP * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

const AllImagesScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { images = [] } = route.params || {};

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      //   onPress={() =>
      //     navigation.navigate(routes.imageViewer, {
      //       images,
      //       startIndex: index,
      //     })
      //   }
      style={styles.imageWrapper}
    >
      <Image source={item} style={styles.image} />
    </TouchableOpacity>
  );

  return (
    <RootView>
      <HeaderComponent
        noRight={true}
        leftIcon
        noFilter
        leftPress={() => navigation.goBack()}
      />

      <FlatList
        data={images}
        numColumns={NUM_COLUMNS}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </RootView>
  );
};

export default AllImagesScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  listContainer: {
    padding: GAP,
  },

  imageWrapper: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    margin: GAP / 2,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
