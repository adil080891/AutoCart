import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Animated,
  TouchableWithoutFeedback,
  Modal,
  StatusBar,
} from 'react-native';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');

const VideoStoryModal = ({ visible, onClose, videos = [] }) => {
  const videoRef = useRef(null);
  const progress = useRef(new Animated.Value(0)).current;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [duration, setDuration] = useState(0);

  /* ===== RESET WHEN MODAL OPENS ===== */
  useEffect(() => {
    if (visible) {
      setCurrentIndex(0);
      setDuration(0);
      progress.setValue(0);
    }
  }, [visible]);

  /* ===== START PROGRESS ONLY AFTER VALID DURATION ===== */
  useEffect(() => {
    if (duration > 0) {
      progress.stopAnimation();
      progress.setValue(0);

      Animated.timing(progress, {
        toValue: 1,
        duration: duration * 1000,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished) goNext();
      });
    }
  }, [duration, currentIndex]);

  /* ===== NEXT / PREV ===== */
  const goNext = () => {
    if (currentIndex < videos.length - 1) {
      setCurrentIndex(i => i + 1);
      setDuration(0);
    } else {
      onClose();
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(i => i - 1);
      setDuration(0);
    }
  };

  /* ===== TAP HANDLER ===== */
  const handleTap = e => {
    const x = e.nativeEvent.locationX;
    if (x > width / 2) goNext();
    else goPrev();
  };

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  if (!visible || videos.length === 0) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      onRequestClose={onClose}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <View style={styles.container}>
        {/* ===== STORY INDICATORS ===== */}
        <View style={styles.indicatorRow}>
          {videos.map((_, i) => (
            <View key={i} style={styles.indicatorBg}>
              {i < currentIndex && <View style={styles.indicatorFull} />}
              {i === currentIndex && (
                <Animated.View
                  style={[styles.indicatorFill, { width: progressWidth }]}
                />
              )}
            </View>
          ))}
        </View>

        {/* ===== VIDEO ===== */}
        <TouchableWithoutFeedback onPress={handleTap}>
          <View style={styles.videoContainer}>
            <Video
              key={videos[currentIndex]?.uri} // 🔥 force remount (important)
              ref={videoRef}
              source={{ uri: videos[currentIndex]?.uri }}
              style={styles.video}
              resizeMode="cover"
              paused={false}
              repeat={false}
              controls={false}
              playInBackground={false}
              playWhenInactive={false}
              ignoreSilentSwitch="ignore"
              bufferConfig={{
                minBufferMs: 1000,
                maxBufferMs: 5000,
                bufferForPlaybackMs: 500,
                bufferForPlaybackAfterRebufferMs: 1000,
              }}
              onLoad={meta => {
                if (meta?.duration && meta.duration > 0) {
                  setDuration(meta.duration);
                }
              }}
              onEnd={goNext}
            />
          </View>
        </TouchableWithoutFeedback>
      </View>
    </Modal>
  );
};

export default VideoStoryModal;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },

  videoContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  video: {
    width,
    height,
  },

  /* ===== INDICATORS ===== */
  indicatorRow: {
    position: 'absolute',
    top: 12, // 👈 since header removed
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
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
