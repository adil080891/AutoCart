import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import Video from 'react-native-video';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import { appIcons, routes } from '../../../services';

const { width, height } = Dimensions.get('window');

// const VIDEO_LIST = [
//   'https://www.w3schools.com/html/mov_bbb.mp4',
//   'https://www.w3schools.com/html/movie.mp4',
//   'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
// ];

const VideoStoryViewer = ({ navigation, route }) => {
  const videoRef = useRef(null);
  const progress = useRef(new Animated.Value(0)).current;
  const VIDEO_LIST = route.params.videos;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [duration, setDuration] = useState(1);
  const [paused, setPaused] = useState(false);

  /* ===== START PROGRESS SYNCED WITH VIDEO ===== */
  const startProgress = () => {
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: duration * 1000,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) goNext();
    });
  };

  /* ===== NEXT STORY ===== */
  const goNext = () => {
    if (currentIndex < VIDEO_LIST.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      navigation.goBack();
      return;
    }
  };

  /* ===== PREVIOUS STORY ===== */
  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
    }
  };

  /* ===== HANDLE TAP ===== */
  const handleTap = e => {
    const x = e.nativeEvent.locationX;
    if (x > width / 2) goNext();
    else goPrev();
  };

  /* ===== RESET ON VIDEO CHANGE ===== */
  useEffect(() => {
    progress.stopAnimation();
    progress.setValue(0);
  }, [currentIndex]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <RootView>
      {/* ===== HEADER ===== */}
      <HeaderComponent noRight leftIcon={appIcons.backIcon} title="My Story" />

      {/* ===== STORY INDICATORS ===== */}
      <View style={styles.indicatorRow}>
        {VIDEO_LIST.map((_, i) => (
          <View key={i} style={styles.indicatorBg}>
            {i === currentIndex && (
              <Animated.View
                style={[styles.indicatorFill, { width: progressWidth }]}
              />
            )}
            {i < currentIndex && <View style={styles.indicatorFull} />}
          </View>
        ))}
      </View>

      {/* ===== VIDEO AREA ===== */}
      <TouchableWithoutFeedback onPress={handleTap}>
        <View style={styles.videoContainer}>
          <Video
            ref={videoRef}
            // source={{ uri: VIDEO_LIST[currentIndex] }}
            source={{ uri: VIDEO_LIST[currentIndex]?.uri }}
            style={styles.video}
            resizeMode="cover"
            paused={paused}
            controls={false}
            ignoreSilentSwitch="ignore"
            onLoad={meta => {
              setDuration(meta.duration);
              startProgress();
            }}
            onEnd={goNext}
          />
        </View>
      </TouchableWithoutFeedback>
    </RootView>
  );
};

export default VideoStoryViewer;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  videoContainer: {
    flex: 1,
    backgroundColor: '#000',
  },

  video: {
    width,
    height: height - 120,
  },

  /* ===== INDICATORS ===== */
  indicatorRow: {
    position: 'absolute',
    top: 90,
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 8,
    zIndex: 10,
  },

  indicatorBg: {
    flex: 1,
    height: 3,
    backgroundColor: '#FFFFFF40',
    marginHorizontal: 2,
    borderRadius: 2,
    overflow: 'hidden',
  },

  indicatorFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
  },

  indicatorFull: {
    height: '100%',
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
});
