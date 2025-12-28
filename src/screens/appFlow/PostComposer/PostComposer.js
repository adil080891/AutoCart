import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
  ImageBackground,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import ImagePicker from 'react-native-image-crop-picker';
import ToggleSwitch from 'toggle-switch-react-native';
import GlobalView from '../../../components/GlobalView';
import AppHeader from '../../../components/AppHeader';
import AppTextInput from '../../../components/AppTextInput';
import Button from '../../../components/button';
import MoodBadge from '../../../components/MoodBadge';
import { moods } from '../FriendProfile/FriendProfile';
import {
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
  appImages,
} from '../../../services';
import { auth } from '../../../services/config/firebaseConfig';
import PostsService from '../../../services/postsService';
import StorageService from '../../../services/storageService';

const PostComposer = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [selectedMood, setSelectedMood] = useState(-1);

  const { user } = useSelector(state => state.auth);
  const insets = useSafeAreaInsets();

  const handleImagePicker = () => {
    ImagePicker.openPicker({
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 800,
      maxHeight: 600,
      cropping: false, // Disable cropping to avoid button issues
      compressImageQuality: 0.8,
      includeExif: true,
      forceJpg: true,
    })
      .then(image => {
        setSelectedImage(image);
      })
      .catch(error => {
        console.log('Image picker error:', error);
        if (error.code === 'E_PICKER_CANCELLED') {
          return;
        }
        if (error.code === 'E_PERMISSION_DENIED') {
          Alert.alert(
            'Permission Required',
            'Storage permission is required to select images from gallery.',
            [{ text: 'OK' }],
          );
        } else {
          Alert.alert('Error', 'Failed to select image. Please try again.');
        }
      });
  };

  const handlePost = async () => {
    if (!content.trim()) {
      Alert.alert('Error', 'Please add some content to your post');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'Please log in to create a post');
      return;
    }

    setLoading(true);
    setLoadingMessage('Preparing your post...');

    try {
      let imageUrl = null;

      // Upload image if selected
      if (selectedImage) {
        setLoadingMessage('Uploading image...');
        console.log('Uploading image...');
        imageUrl = await StorageService.uploadPostImage(
          selectedImage.path,
          user?.uid,
          Date.now().toString(),
        );
        console.log('Image uploaded:', imageUrl);
      }

      setLoadingMessage('Creating your post...');
      const postData = {
        content: content.trim(),
        isAnonymous,
        authorId: user?.uid,
        authorName: isAnonymous ? 'Anonymous' : user?.displayName || 'User',
        authorAge: user?.age || 22,
        authorRole: 'Model', // Default role
        imageUrl: imageUrl,
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: 0,
        mood:
          selectedMood !== -1 ? moods[selectedMood]?.id || 'Happy' : 'Happy',
      };

      console.log('Creating post with data:', postData);
      const postId = await PostsService.createPost(postData);

      if (postId) {
        console.log('Post created successfully:', postId);
        setLoadingMessage('Post created successfully!');
        Alert.alert('Success', 'Your post has been released!', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      }
    } catch (error) {
      console.error('Error creating post:', error);
      Alert.alert('Error', 'Failed to create post. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMessage('');
    }
  };

  return (
    <GlobalView backgroundColor={colors.white}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Composer</Text>
      </View>

      <ScrollView
        style={[styles.container, { paddingTop: insets.top }]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: heightPixel(20) }}
      >
        {/* Profile Section with Blurred Background */}
        <View style={styles.profileSection}>
          <ImageBackground
            source={appImages.girl1} // Default profile image
            style={styles.profileBackground}
            blurRadius={10}
          >
            <View style={styles.profileOverlay}>
              <Text style={styles.profileName}>
                {user?.displayName || 'User'} ({user?.age || 22})
              </Text>
              <Text style={styles.profileRole}>Model</Text>
            </View>
          </ImageBackground>

          {/* Mood Badges */}
          <View style={styles.moodBadges}>
            <TouchableOpacity style={styles.moodBadge}>
              <Text style={styles.moodBadgeText}>×</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.moodBadge, styles.moodBadgeActive]}
            >
              <Text style={styles.moodBadgeText}>★</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.moodBadge}>
              <Text style={styles.moodBadgeText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Compose Section */}
        <View style={styles.composeSection}>
          <Text style={styles.composeTitle}>Compose A Post</Text>

          <View style={styles.textInputContainer}>
            <AppTextInput
              value={content}
              onChangeText={setContent}
              placeholder="Type your message here..."
              multiline
              numberOfLines={8}
              textAlignVertical="top"
              maxLength={300}
              containerStyle={styles.textInput}
            />

            <View style={styles.inputFooter}>
              <Text style={styles.characterCount}>{content.length}/300</Text>
              <TouchableOpacity
                style={styles.uploadIcon}
                onPress={handleImagePicker}
              >
                <Text style={styles.uploadIconText}>📷</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.attachmentIcon}>
                <Text style={styles.attachmentIconText}>📎</Text>
              </TouchableOpacity>
            </View>

            {/* Selected Image Preview */}
            {selectedImage && (
              <View style={styles.imagePreview}>
                <Image
                  source={{ uri: selectedImage.path }}
                  style={styles.previewImage}
                />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Text style={styles.removeImageText}>×</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Anonymous Toggle */}
        <View style={styles.anonymousSection}>
          <View style={styles.anonymousInfo}>
            <Text style={styles.anonymousLabel}>Post Anonymously</Text>
            <Text style={styles.anonymousDescription}>
              Your identity will be hidden from other users
            </Text>
          </View>
          <ToggleSwitch
            isOn={isAnonymous}
            onColor={colors.lightPink}
            offColor={colors.lightGray}
            size="medium"
            onToggle={setIsAnonymous}
          />
        </View>

        {/* Mood Selection */}
        <View style={styles.moodSection}>
          <Text style={styles.moodLabel}>How are you feeling?</Text>
          <FlatList
            style={styles.moodList}
            contentContainerStyle={styles.moodListContainer}
            horizontal
            scrollEnabled={false}
            data={moods}
            renderItem={({ item, index }) => (
              <MoodBadge
                selected={index === selectedMood}
                onPress={() => setSelectedMood(index)}
                item={item}
              />
            )}
          />
        </View>

        {/* Release Button */}
        <Button
          onPress={handlePost}
          disabled={loading || !content.trim()}
          containerStyle={[
            styles.releaseButton,
            !content.trim() && styles.releaseButtonDisabled,
          ]}
        >
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={colors.white} />
              <Text style={styles.loadingText}>
                {loadingMessage || 'Releasing...'}
              </Text>
            </View>
          ) : (
            'Release it'
          )}
        </Button>

        {/* Safety Message */}
        <Text style={styles.safetyMessage}>
          It's okay to share, you're in a safe space.
        </Text>
      </ScrollView>
    </GlobalView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(15),
    backgroundColor: colors.lightPink,
  },
  backButton: {
    marginRight: widthPixel(15),
  },
  backArrow: {
    fontSize: fontPixel(24),
    color: colors.black,
    fontFamily: fontFamily.appTextBold,
  },
  headerTitle: {
    fontSize: fontPixel(20),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
  },
  profileSection: {
    marginBottom: heightPixel(20),
  },
  profileBackground: {
    height: heightPixel(200),
    justifyContent: 'flex-end',
  },
  profileOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: widthPixel(20),
  },
  profileName: {
    fontSize: fontPixel(24),
    fontFamily: fontFamily.appTextBold,
    color: colors.white,
    marginBottom: heightPixel(5),
  },
  profileRole: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextMedium,
    color: colors.white,
  },
  moodBadges: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: heightPixel(15),
    gap: widthPixel(15),
  },
  moodBadge: {
    width: widthPixel(40),
    height: widthPixel(40),
    borderRadius: widthPixel(20),
    backgroundColor: colors.red,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodBadgeActive: {
    backgroundColor: colors.orange,
  },
  moodBadgeText: {
    color: colors.white,
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextBold,
  },
  composeSection: {
    backgroundColor: colors.white,
    marginHorizontal: widthPixel(20),
    marginBottom: heightPixel(20),
    borderRadius: widthPixel(12),
    padding: widthPixel(20),
    borderWidth: 1,
    borderColor: colors.lightPink,
  },
  composeTitle: {
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    marginBottom: heightPixel(15),
  },
  textInputContainer: {
    position: 'relative',
  },
  textInput: {
    borderColor: colors.lightPink,
    borderWidth: 1,
    borderRadius: widthPixel(8),
    minHeight: heightPixel(120),
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: heightPixel(10),
  },
  characterCount: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
  },
  uploadIcon: {
    width: widthPixel(30),
    height: widthPixel(30),
    borderRadius: widthPixel(15),
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadIconText: {
    fontSize: fontPixel(16),
    color: colors.black,
  },
  attachmentIcon: {
    width: widthPixel(30),
    height: widthPixel(30),
    borderRadius: widthPixel(15),
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachmentIconText: {
    fontSize: fontPixel(16),
  },
  anonymousSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: widthPixel(20),
    marginBottom: heightPixel(20),
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(15),
    backgroundColor: colors.lightGray,
    borderRadius: widthPixel(8),
  },
  anonymousInfo: {
    flex: 1,
    marginRight: widthPixel(15),
  },
  anonymousLabel: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(5),
  },
  anonymousDescription: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
    lineHeight: fontPixel(16),
  },
  releaseButton: {
    marginHorizontal: widthPixel(20),
    marginBottom: heightPixel(20),
    backgroundColor: colors.lightPink,
    borderRadius: widthPixel(8),
  },
  releaseButtonDisabled: {
    opacity: 0.5,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginLeft: widthPixel(10),
    color: colors.white,
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextMedium,
  },
  safetyMessage: {
    textAlign: 'center',
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
    marginBottom: heightPixel(20),
    paddingHorizontal: widthPixel(20),
  },
  imagePreview: {
    marginTop: heightPixel(15),
    marginBottom: heightPixel(10),
    position: 'relative',
    paddingHorizontal: widthPixel(20),
  },
  previewImage: {
    width: '100%',
    height: heightPixel(150),
    borderRadius: widthPixel(8),
    resizeMode: 'cover',
  },
  removeImageButton: {
    position: 'absolute',
    top: heightPixel(10),
    right: widthPixel(10),
    width: widthPixel(30),
    height: widthPixel(30),
    borderRadius: widthPixel(15),
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeImageText: {
    color: colors.white,
    fontSize: fontPixel(18),
    fontWeight: 'bold',
  },
  moodSection: {
    marginHorizontal: widthPixel(20),
    marginBottom: heightPixel(20),
  },
  moodLabel: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(10),
  },
  moodList: {
    marginTop: heightPixel(5),
  },
  moodListContainer: {
    alignItems: 'center',
    columnGap: widthPixel(15),
  },
});

export default PostComposer;
