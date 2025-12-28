import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { colors, fontPixel, heightPixel, widthPixel } from '../services';
import VoiceService from '../services/voiceService';

const { width: screenWidth } = Dimensions.get('window');

const VoiceMessageComp = ({
  voiceUrl,
  duration,
  isSender = false,
  onPlay,
  onStop,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [waveformAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    if (isPlaying) {
      startWaveformAnimation();
    } else {
      stopWaveformAnimation();
    }
  }, [isPlaying]);

  const startWaveformAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveformAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(waveformAnimation, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  const stopWaveformAnimation = () => {
    waveformAnimation.stopAnimation();
    Animated.timing(waveformAnimation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handlePlayPause = async () => {
    console.log('Voice message play/pause pressed:', {
      voiceUrl,
      isPlaying,
      duration,
    });

    try {
      if (isPlaying) {
        console.log('Stopping voice message playback');
        await VoiceService.stopPlaying();
        setIsPlaying(false);
        onStop?.();
      } else {
        console.log('Starting voice message playback');

        // Check if voiceUrl exists
        if (!voiceUrl) {
          console.log('No voice URL provided');
          return;
        }

        const success = await VoiceService.playVoiceMessage(voiceUrl);
        console.log('Voice playback result:', success);

        if (success) {
          setIsPlaying(true);
          onPlay?.();

          // Simulate playback progress
          const progressInterval = setInterval(() => {
            setCurrentTime(prev => {
              if (prev >= duration) {
                console.log('Voice message playback completed');
                clearInterval(progressInterval);
                setIsPlaying(false);
                onStop?.();
                return 0;
              }
              return prev + 0.1;
            });
          }, 100);

          // Clean up interval when component unmounts or stops playing
          setTimeout(() => {
            clearInterval(progressInterval);
          }, duration * 1000);
        } else {
          console.log('Failed to play voice message');
        }
      }
    } catch (error) {
      console.error('Error playing voice message:', error);
      setIsPlaying(false);
    }
  };

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isSender ? styles.senderContainer : styles.receiverContainer,
      ]}
      onPress={handlePlayPause}
      activeOpacity={0.8}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      {/* Play/Pause Button */}
      <View style={styles.playButton}>
        <Text style={styles.playIcon}>{isPlaying ? '⏸️' : '▶️'}</Text>
      </View>

      {/* Waveform Visualization */}
      <View style={styles.waveformContainer}>
        {Array.from({ length: 20 }, (_, index) => {
          const height = isPlaying
            ? Math.random() * 20 + 5
            : Math.random() * 10 + 2;

          return (
            <Animated.View
              key={index}
              style={[
                styles.waveformBar,
                {
                  height: isPlaying ? height : height * 0.3,
                  opacity: isPlaying ? 1 : 0.5,
                  transform: [
                    {
                      scaleY: waveformAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.3, 1],
                      }),
                    },
                  ],
                },
              ]}
            />
          );
        })}
      </View>

      {/* Duration and Progress */}
      <View style={styles.durationContainer}>
        <Text
          style={[
            styles.durationText,
            isSender ? styles.senderText : styles.receiverText,
          ]}
        >
          {formatTime(isPlaying ? currentTime : duration)}
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBackground} />
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: widthPixel(12),
    paddingVertical: heightPixel(8),
    borderRadius: widthPixel(20),
    maxWidth: screenWidth * 0.7,
    minWidth: widthPixel(120),
  },
  senderContainer: {
    backgroundColor: colors.theme,
    alignSelf: 'flex-end',
  },
  receiverContainer: {
    backgroundColor: colors.lightGray,
    alignSelf: 'flex-start',
  },
  playButton: {
    width: widthPixel(32),
    height: widthPixel(32),
    borderRadius: widthPixel(16),
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: widthPixel(8),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  playIcon: {
    fontSize: fontPixel(14),
    color: colors.theme,
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    height: heightPixel(30),
    justifyContent: 'space-between',
    marginRight: widthPixel(8),
  },
  waveformBar: {
    width: 2,
    backgroundColor: colors.white,
    borderRadius: 1,
    marginHorizontal: 0.5,
  },
  durationContainer: {
    alignItems: 'center',
    minWidth: widthPixel(40),
  },
  durationText: {
    fontSize: fontPixel(12),
    fontWeight: '600',
    marginBottom: heightPixel(2),
  },
  senderText: {
    color: colors.white,
  },
  receiverText: {
    color: colors.black,
  },
  progressContainer: {
    width: widthPixel(30),
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 1,
    overflow: 'hidden',
  },
  progressBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: 1,
  },
});

export default VoiceMessageComp;
