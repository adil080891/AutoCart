import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
  Dimensions,
} from 'react-native';
import { colors, fontPixel, heightPixel, widthPixel } from '../services';
import VoiceService from '../services/voiceService';

const { width: screenWidth } = Dimensions.get('window');

const VoiceRecorderComp = ({
  onRecordingComplete,
  onCancel,
  disabled = false,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [recordingPath, setRecordingPath] = useState(null);
  const [pulseAnimation] = useState(new Animated.Value(1));
  const [waveformAnimation] = useState(new Animated.Value(0));

  const durationInterval = useRef(null);
  const waveformInterval = useRef(null);

  useEffect(() => {
    if (isRecording) {
      startPulseAnimation();
      startWaveformAnimation();
      startDurationTimer();
    } else {
      stopPulseAnimation();
      stopWaveformAnimation();
      stopDurationTimer();
    }
  }, [isRecording]);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.2,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  const stopPulseAnimation = () => {
    pulseAnimation.stopAnimation();
    Animated.timing(pulseAnimation, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const startWaveformAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveformAnimation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(waveformAnimation, {
          toValue: 0,
          duration: 300,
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

  const startDurationTimer = () => {
    durationInterval.current = setInterval(() => {
      setRecordingDuration(prev => prev + 0.1);
    }, 100);
  };

  const stopDurationTimer = () => {
    if (durationInterval.current) {
      clearInterval(durationInterval.current);
      durationInterval.current = null;
    }
  };

  const handleStartRecording = async () => {
    console.log('Starting voice recording...');
    try {
      // Check if VoiceService is available
      if (!VoiceService) {
        console.error('VoiceService not available');
        Alert.alert('Error', 'Voice service not available');
        return;
      }

      const success = await VoiceService.startRecording();
      console.log('Voice recording started:', success);
      if (success) {
        setIsRecording(true);
        setRecordingDuration(0);
        setRecordingPath(null);
        console.log('Recording state updated to true');
      } else {
        console.log('Failed to start recording - permission denied');
        Alert.alert(
          'Permission Required',
          'Microphone permission is required to record voice messages.',
          [{ text: 'OK' }],
        );
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
    }
  };

  const handleStopRecording = async () => {
    console.log('Stopping voice recording...');
    try {
      const result = await VoiceService.stopRecording();
      console.log('Voice recording stopped, result:', result);
      if (result) {
        setRecordingPath(result.path);
        setIsRecording(false);
        setRecordingDuration(result.duration);
        console.log('Recording completed:', {
          path: result.path,
          duration: result.duration,
        });
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
      Alert.alert('Error', 'Failed to stop recording. Please try again.');
    }
  };

  const handleSendRecording = () => {
    if (recordingPath && onRecordingComplete) {
      onRecordingComplete(recordingPath, recordingDuration);
    }
  };

  const handleCancelRecording = () => {
    Alert.alert(
      'Cancel Recording',
      'Are you sure you want to cancel this voice message?',
      [
        { text: 'Keep Recording', style: 'cancel' },
        {
          text: 'Cancel',
          style: 'destructive',
          onPress: () => {
            VoiceService.stopRecording();
            setRecordingPath(null);
            setRecordingDuration(0);
            setIsRecording(false);
            onCancel?.();
          },
        },
      ],
    );
  };

  const formatDuration = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopDurationTimer();
      if (waveformInterval.current) {
        clearInterval(waveformInterval.current);
      }
    };
  }, []);

  console.log('VoiceRecorderComp rendered:', {
    isRecording,
    recordingPath,
    disabled,
  });

  return (
    <View style={styles.container}>
      {/* Recording Status */}
      {isRecording && (
        <View style={styles.recordingStatus}>
          <View style={styles.recordingIndicator}>
            <Animated.View
              style={[
                styles.recordingDot,
                {
                  transform: [{ scale: pulseAnimation }],
                },
              ]}
            />
            <Text style={styles.recordingText}>
              Recording... {formatDuration(recordingDuration)}
            </Text>
          </View>

          {/* Waveform Visualization */}
          <View style={styles.waveformContainer}>
            {Array.from({ length: 15 }, (_, index) => {
              const height = Math.random() * 20 + 5;
              return (
                <Animated.View
                  key={index}
                  style={[
                    styles.waveformBar,
                    {
                      height: height,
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
        </View>
      )}

      {/* Voice Message Controls */}
      {recordingPath && !isRecording && (
        <View style={styles.voiceControls}>
          <Text style={styles.voiceDuration}>
            Voice message ({formatDuration(recordingDuration)})
          </Text>
          <View style={styles.voiceButtons}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancelRecording}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.sendVoiceButton}
              onPress={handleSendRecording}
            >
              <Text style={styles.sendVoiceText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Recording Button */}
      <TouchableOpacity
        style={[
          styles.recordButton,
          isRecording && styles.recordingButton,
          disabled && styles.disabledButton,
        ]}
        onPress={isRecording ? handleStopRecording : handleStartRecording}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text style={styles.recordButtonText}>{isRecording ? '⏹️' : '🎤'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(8),
  },
  recordingStatus: {
    backgroundColor: '#FEF3C7',
    paddingVertical: heightPixel(12),
    paddingHorizontal: widthPixel(16),
    borderRadius: widthPixel(8),
    marginBottom: heightPixel(8),
    alignItems: 'center',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: heightPixel(8),
  },
  recordingDot: {
    width: widthPixel(12),
    height: widthPixel(12),
    borderRadius: widthPixel(6),
    backgroundColor: '#EF4444',
    marginRight: widthPixel(8),
  },
  recordingText: {
    fontSize: fontPixel(14),
    color: '#D97706',
    fontWeight: '600',
  },
  waveformContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: heightPixel(30),
  },
  waveformBar: {
    width: 3,
    backgroundColor: '#D97706',
    borderRadius: 1.5,
    marginHorizontal: 1,
  },
  voiceControls: {
    backgroundColor: '#F3F4F6',
    paddingVertical: heightPixel(12),
    paddingHorizontal: widthPixel(16),
    borderRadius: widthPixel(8),
    marginBottom: heightPixel(8),
  },
  voiceDuration: {
    fontSize: fontPixel(14),
    color: '#374151',
    textAlign: 'center',
    marginBottom: heightPixel(8),
    fontWeight: '500',
  },
  voiceButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#EF4444',
    paddingVertical: heightPixel(8),
    paddingHorizontal: widthPixel(16),
    borderRadius: widthPixel(6),
    marginRight: widthPixel(8),
    alignItems: 'center',
  },
  cancelText: {
    color: '#FFFFFF',
    fontSize: fontPixel(14),
    fontWeight: '600',
  },
  sendVoiceButton: {
    flex: 1,
    backgroundColor: '#10B981',
    paddingVertical: heightPixel(8),
    paddingHorizontal: widthPixel(16),
    borderRadius: widthPixel(6),
    marginLeft: widthPixel(8),
    alignItems: 'center',
  },
  sendVoiceText: {
    color: '#FFFFFF',
    fontSize: fontPixel(14),
    fontWeight: '600',
  },
  recordButton: {
    width: widthPixel(50),
    height: widthPixel(50),
    borderRadius: widthPixel(25),
    backgroundColor: colors.theme,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recordingButton: {
    backgroundColor: '#EF4444',
  },
  disabledButton: {
    backgroundColor: '#D1D5DB',
  },
  recordButtonText: {
    fontSize: fontPixel(20),
  },
});

export default VoiceRecorderComp;
