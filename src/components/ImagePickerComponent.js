// // components/ImagePickerComponent.js
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   FlatList,
//   Alert,
//   ImageBackground,
// } from 'react-native';
// import ImagePicker from 'react-native-image-crop-picker';
// import { heightPixel, widthPixel } from '../services';

// const MAX_IMAGES = 20;

// const ImagePickerComponent = ({ images, setImages, title }) => {
//   /* ===== OPEN PICKER ===== */
//   const openGallery = async () => {
//     try {
//       const result = await ImagePicker.openPicker({
//         multiple: true,
//         mediaType: 'photo',
//         maxFiles: MAX_IMAGES - images.length,
//       });

//       const formatted = result.map(img => ({
//         uri: img.path,
//         mime: img.mime,
//       }));

//       setImages(prev => [...prev, ...formatted]);
//     } catch (e) {}
//   };

//   const openCamera = async () => {
//     try {
//       const img = await ImagePicker.openCamera({
//         cropping: true,
//       });

//       setImages(prev => [...prev, { uri: img.path, mime: img.mime }]);
//     } catch (e) {}
//   };

//   /* ===== ACTION SHEET ===== */
//   const addImage = () => {
//     Alert.alert('Upload Image', 'Choose source', [
//       { text: 'Camera', onPress: openCamera },
//       { text: 'Gallery', onPress: openGallery },
//       { text: 'Cancel', style: 'cancel' },
//     ]);
//   };

//   /* ===== REMOVE IMAGE ===== */
//   const removeImage = index => {
//     console.log(index);
//     setImages(prev => prev.filter((_, i) => i !== index - 1));
//   };

//   /* ===== SET FEATURE IMAGE ===== */
//   const setMainImage = index => {
//     const copy = [...images];
//     const selected = copy.splice(index, 1)[0];
//     setImages([selected, ...copy]);
//   };

//   /* ===== RENDER ITEM ===== */
//   const renderItem = ({ item, index }) => {
//     if (item === 'ADD') {
//       return (
//         <TouchableOpacity style={styles.addBox} onPress={addImage}>
//           <Text style={styles.plus}>＋</Text>
//         </TouchableOpacity>
//       );
//     }

//     return (
//       <View style={styles.imageBox}>
//         <ImageBackground
//           borderRadius={12}
//           source={{ uri: item.uri }}
//           style={styles.image}
//         >
//           <View
//             style={{
//               width: widthPixel(70),
//               //   position: 'absolute',
//               //   top: 10,
//               //   left: widthPixel(10),
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'flex-end',
//             }}
//           >
//             {/* <TouchableOpacity
//               style={styles.edit}
//               onPress={() => setMainImage(index)}
//             >
//               <Text style={styles.editText}>✎</Text>
//             </TouchableOpacity> */}

//             <TouchableOpacity
//               style={styles.remove}
//               onPress={() => removeImage(index)}
//             >
//               <Text style={styles.removeText}>✕</Text>
//             </TouchableOpacity>
//           </View>
//         </ImageBackground>
//       </View>
//     );
//   };

//   const data = images.length < MAX_IMAGES ? ['ADD', ...images] : images;

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{title || 'Upload Images'}</Text>
//       <Text style={styles.sub}>You can upload up to 20 images</Text>
//       <FlatList
//         horizontal
//         data={data}
//         keyExtractor={(_, i) => i.toString()}
//         renderItem={renderItem}
//         showsHorizontalScrollIndicator={false}
//       />
//     </View>
//   );
// };

// export default ImagePickerComponent;

// /* ===== STYLES ===== */

// const styles = StyleSheet.create({
//   container: {
//     marginBottom: 24,
//     paddingHorizontal: widthPixel(20),
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 6,
//   },
//   sub: {
//     fontSize: 13,
//     color: '#9CA3AF',
//     marginBottom: 12,
//   },

//   addBox: {
//     width: 90,
//     height: 90,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: '#E5E7EB',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   plus: {
//     fontSize: 32,
//     color: '#9CA3AF',
//   },

//   imageBox: {
//     width: widthPixel(90),
//     height: widthPixel(90),
//     borderRadius: 12,
//     overflow: 'hidden',
//     marginRight: 12,
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//     alignItems: 'center',
//     paddingTop: heightPixel(5),
//   },

//   star: {
//     position: 'absolute',
//     top: 6,
//     left: 6,
//     color: '#FACC15',
//     fontSize: 16,
//   },

//   edit: {
//     // position: 'absolute',
//     // top: 6,
//     // right: 6,
//     backgroundColor: '#00000080',
//     padding: 4,
//     borderRadius: 6,
//   },
//   editText: {
//     color: '#FFF',
//     fontSize: 12,
//   },

//   remove: {
//     // position: 'absolute',
//     // bottom: 6,
//     // right: 6,
//     backgroundColor: '#EF4444',
//     padding: 2,
//     paddingHorizontal: 5,
//     borderRadius: 6,
//   },
//   removeText: {
//     color: '#FFF',
//     fontSize: 12,
//   },
// });

// components/ImagePickerComponent.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  ImageBackground,
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { colors, heightPixel, widthPixel } from '../services';

const MAX_FILES = 20;

const ImagePickerComponent = ({ images, setImages, title, isVideo }) => {
  /* ===== OPEN GALLERY (IMAGES + VIDEOS) ===== */

  const openGalleryImages = async () => {
    try {
      const result = await ImagePicker.openPicker({
        multiple: true,
        mediaType: 'photo', // ✅ IMAGE + VIDEO
        maxFiles: MAX_FILES - images.length,
      });

      const formatted = result.map(file => ({
        uri: file.path,
        mime: file.mime,
        type: file.mime.startsWith('video') ? 'video' : 'image',
      }));

      setImages(prev => [...prev, ...formatted]);
    } catch (e) {}
  };
  const openGallery = async () => {
    try {
      const result = await ImagePicker.openPicker({
        multiple: true,
        mediaType: 'any', // ✅ IMAGE + VIDEO
        maxFiles: MAX_FILES - images.length,
      });

      const formatted = result.map(file => ({
        uri: file.path,
        mime: file.mime,
        type: file.mime.startsWith('video') ? 'video' : 'image',
      }));

      setImages(prev => [...prev, ...formatted]);
    } catch (e) {}
  };

  /* ===== OPEN CAMERA (ASK WHAT TO CAPTURE) ===== */
  const openCameraImages = async () => {
    const img = await ImagePicker.openCamera({
      mediaType: 'photo',
      cropping: true,
    });

    setImages(prev => [
      ...prev,
      { uri: img.path, mime: img.mime, type: 'image' },
    ]);
    return;
  };
  const openCamera = () => {
    Alert.alert('Capture', 'Choose type', [
      {
        text: 'Photo',
        onPress: async () => {
          const img = await ImagePicker.openCamera({
            mediaType: 'photo',
            cropping: true,
          });

          setImages(prev => [
            ...prev,
            { uri: img.path, mime: img.mime, type: 'image' },
          ]);
        },
      },
      {
        text: 'Video',
        onPress: async () => {
          const video = await ImagePicker.openCamera({
            mediaType: 'video',
          });

          setImages(prev => [
            ...prev,
            { uri: video.path, mime: video.mime, type: 'video' },
          ]);
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  /* ===== ADD IMAGE / VIDEO ===== */
  const addMedia = () => {
    Alert.alert('Upload', 'Choose source', [
      { text: 'Camera', onPress: isVideo ? openCamera : openCameraImages },
      { text: 'Gallery', onPress: isVideo ? openGallery : openGalleryImages },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  /* ===== REMOVE FILE ===== */
  const removeFile = index => {
    setImages(prev => prev.filter((_, i) => i !== index - 1));
  };

  /* ===== RENDER ITEM ===== */
  const renderItem = ({ item, index }) => {
    if (item === 'ADD') {
      return (
        <TouchableOpacity style={styles.addBox} onPress={addMedia}>
          <Text style={styles.plus}>＋</Text>
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.imageBox}>
        <ImageBackground
          source={{ uri: item.uri }}
          style={styles.image}
          borderRadius={12}
        >
          {/* VIDEO ICON */}

          {/* REMOVE */}

          {item.type === 'video' && <Text style={styles.videoIcon}>▶</Text>}
        </ImageBackground>
        <TouchableOpacity
          style={styles.remove}
          onPress={() => removeFile(index)}
        >
          <Text style={styles.removeText}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const data = images.length < MAX_FILES ? ['ADD', ...images] : images;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title || 'Upload Images'}</Text>
      <Text style={styles.sub}>
        {isVideo
          ? `You can upload up to ${MAX_FILES} images or videos`
          : `You can upload up to ${MAX_FILES} images`}
      </Text>

      <FlatList
        horizontal
        data={data}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default ImagePickerComponent;

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    paddingHorizontal: widthPixel(20),
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  sub: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 5,
  },

  addBox: {
    marginTop: heightPixel(10),
    width: widthPixel(90),
    height: widthPixel(90),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  plus: {
    fontSize: 32,
    color: '#9CA3AF',
  },

  imageBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginRight: 12,
  },
  image: {
    marginTop: heightPixel(10),
    width: widthPixel(90),
    height: widthPixel(90),
    alignItems: 'center',
    justifyContent: 'center',
    // paddingTop: heightPixel(5),
  },

  star: {
    position: 'absolute',
    top: 6,
    left: 6,
    color: '#FACC15',
    fontSize: 16,
  },

  edit: {
    // position: 'absolute',
    // top: 6,
    // right: 6,
    backgroundColor: '#00000080',
    padding: 4,
    borderRadius: 6,
  },
  editText: {
    color: '#FFF',
    fontSize: 12,
  },

  remove: {
    width: widthPixel(21),
    height: widthPixel(21),
    // marginLeft: widthPixel(2),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.grey,
    borderRadius: 20,
  },
  removeText: {
    bottom: 1,
    color: '#FFF',
    fontSize: 12,
  },
  videoBadge: {
    // position: 'absolute',
    // top: 16,
    // left: 6,
    backgroundColor: '#00000080',
    padding: 6,
    paddingHorizontal: widthPixel(12),
    borderRadius: 20,
  },
  videoIcon: {
    color: 'red',
    fontSize: 40,
  },
});
