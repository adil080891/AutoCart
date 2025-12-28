import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { appIcons, colors } from '../services';
import VoiceService from '../services/voiceService';

const SendMessageComp = ({
  disabled,
  onChangeText,
  value,
  onSendPress,
  onSendVoiceMessage,
}) => {
  const [inputHeight, setInputHeight] = useState(40);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [recordingPath, setRecordingPath] = useState(null);

  // Constants for input sizing
  const MIN_INPUT_HEIGHT = 40;
  const MAX_INPUT_HEIGHT = 150; // Increased max height for better long text support

  // Update recording duration
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  // Reset height when value is cleared externally (e.g., after sending message)
  useEffect(() => {
    if (!value || value.trim() === '') {
      // Only reset if not already at minimum height
      if (inputHeight !== MIN_INPUT_HEIGHT) {
        setInputHeight(MIN_INPUT_HEIGHT);
      }
    }
  }, [value]);

  // Handle voice recording
  const handleVoiceRecording = async () => {
    try {
      if (isRecording) {
        // Stop recording
        const result = await VoiceService.stopRecording();
        if (result) {
          setRecordingPath(result.path);
          setIsRecording(false);
          setRecordingDuration(result.duration);
        }
      } else {
        // Start recording
        const success = await VoiceService.startRecording();
        if (success) {
          setIsRecording(true);
          setRecordingDuration(0);
          setRecordingPath(null);
        } else {
          Alert.alert(
            'Permission Required',
            'Microphone permission is required to record voice messages.',
            [{ text: 'OK' }],
          );
        }
      }
    } catch (error) {
      console.error('Voice recording error:', error);
      Alert.alert('Error', 'Failed to record voice message. Please try again.');
    }
  };

  // Handle sending voice message
  const handleSendVoiceMessage = async () => {
    if (!recordingPath || !onSendVoiceMessage) {
      Alert.alert('Error', 'No voice message to send');
      return;
    }

    try {
      await onSendVoiceMessage(recordingPath, recordingDuration);
      setRecordingPath(null);
      setRecordingDuration(0);
    } catch (error) {
      console.error('Error sending voice message:', error);
      Alert.alert('Error', 'Failed to send voice message. Please try again.');
    }
  };

  // Handle canceling voice recording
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
          },
        },
      ],
    );
  };

  // Add separate debounce timer for content size changes
  const contentSizeDebounceTimer = useRef(null);

  const handleContentSizeChange = useCallback(
    event => {
      // Only use onContentSizeChange for Android to prevent iOS flickering
      if (
        Platform.OS === 'android' &&
        event?.nativeEvent?.contentSize?.height
      ) {
        // Clear previous timer
        if (contentSizeDebounceTimer.current) {
          clearTimeout(contentSizeDebounceTimer.current);
        }

        // Debounce content size changes
        contentSizeDebounceTimer.current = setTimeout(() => {
          const { height } = event.nativeEvent.contentSize;
          const newHeight = Math.min(
            Math.max(height, MIN_INPUT_HEIGHT),
            MAX_INPUT_HEIGHT,
          );

          // Only update if height significantly changed to prevent flickering
          if (Math.abs(newHeight - inputHeight) > 3) {
            setInputHeight(newHeight);
          }
        }, 30); // Shorter debounce for Android since it's more reliable
      }
    },
    [inputHeight, MIN_INPUT_HEIGHT, MAX_INPUT_HEIGHT],
  );

  const formatDuration = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Memoized style objects to prevent re-renders
  const textInputStyle = useMemo(
    () => [
      styles.textInput,
      {
        height: inputHeight,
        maxHeight: MAX_INPUT_HEIGHT,
      },
    ],
    [inputHeight, MAX_INPUT_HEIGHT],
  );

  const sendButtonStyle = useMemo(
    () => [
      styles.sendButton,
      { marginBottom: inputHeight > MIN_INPUT_HEIGHT ? 4 : 0 },
      !value?.trim() && !recordingPath && styles.sendButtonDisabled,
    ],
    [inputHeight, MIN_INPUT_HEIGHT, value, recordingPath],
  );

  // Add debounce timer ref
  const debounceTimer = useRef(null);

  // Enhanced text change handler with proper debouncing to prevent flickering
  const handleTextChange = useCallback(
    text => {
      onChangeText(text);

      // For iOS, manually calculate height based on text content with debouncing
      if (Platform.OS === 'ios') {
        // Clear previous timer
        if (debounceTimer.current) {
          clearTimeout(debounceTimer.current);
        }

        // Debounce height calculation to prevent flickering
        debounceTimer.current = setTimeout(() => {
          if (!text || text.trim() === '') {
            // Reset to minimum height when text is empty
            if (inputHeight !== MIN_INPUT_HEIGHT) {
              setInputHeight(MIN_INPUT_HEIGHT);
            }
          } else {
            const lineHeight = 20;
            const lines = text.split('\n').length;
            const textLines = Math.max(lines, Math.ceil(text.length / 35)); // Approximate chars per line
            const calculatedHeight = Math.max(
              MIN_INPUT_HEIGHT,
              Math.min(textLines * lineHeight + 16, MAX_INPUT_HEIGHT),
            );

            // Only update if height significantly changed to prevent micro-flickering
            if (Math.abs(calculatedHeight - inputHeight) > 5) {
              setInputHeight(calculatedHeight);
            }
          }
        }, 50); // 50ms debounce delay
      }
    },
    [onChangeText, inputHeight, MIN_INPUT_HEIGHT, MAX_INPUT_HEIGHT],
  );

  // Cleanup debounce timers
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      if (contentSizeDebounceTimer.current) {
        clearTimeout(contentSizeDebounceTimer.current);
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Recording Status */}
      {isRecording && (
        <View style={styles.recordingStatus}>
          <Text style={styles.recordingText}>
            Recording... {formatDuration(recordingDuration)}
          </Text>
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
              onPress={handleSendVoiceMessage}
            >
              <Text style={styles.sendVoiceText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <View
        style={[styles.inputContainer, { minHeight: MIN_INPUT_HEIGHT + 16 }]}
      >
        <TextInput
          style={textInputStyle}
          value={value}
          onChangeText={handleTextChange}
          onContentSizeChange={handleContentSizeChange}
          placeholder="Type your message here..."
          placeholderTextColor="#9CA3AF"
          multiline
          textAlignVertical="top"
          scrollEnabled={inputHeight >= MAX_INPUT_HEIGHT}
          editable={!isRecording}
          returnKeyType="default"
          blurOnSubmit={false}
          enablesReturnKeyAutomatically={false}
        />

        {/* <TouchableOpacity
          style={[styles.voiceButton, isRecording && styles.recordingButton]}
          onPress={handleVoiceRecording}
          disabled={disabled}
          activeOpacity={0.7}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.voiceButtonText}>
            {isRecording ? '⏹️' : '🎤'}
          </Text>
        </TouchableOpacity> */}

        <TouchableOpacity
          style={[
            styles.sendButton,
            { marginBottom: inputHeight > MIN_INPUT_HEIGHT ? 4 : 0 }, // Adjust position for tall inputs
            !value?.trim() && !recordingPath && styles.sendButtonDisabled,
          ]}
          onPress={onSendPress}
          disabled={disabled || (!value?.trim() && !recordingPath)}
          activeOpacity={0.7}
        >
          <Image
            source={appIcons.send}
            style={styles.sendIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    // backgroundColor: colors.white,
    paddingBottom: 20, // Extra padding for bottom safe area
    paddingTop: 8, // Added top padding for better spacing
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    maxHeight: 200, // Container max height to accommodate larger text input
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
    paddingVertical: Platform.OS === 'ios' ? 8 : 8,
    paddingRight: 12,
    minHeight: 40,
    lineHeight: Platform.OS === 'ios' ? 20 : 22,
    textAlignVertical: 'top',
    includeFontPadding: false, // Android specific - removes extra padding
  },
  voiceButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    borderWidth: 2,
    borderColor: '#059669',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  voiceButtonText: {
    fontSize: 20,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    alignSelf: 'flex-end', // Always align to bottom of container
  },
  sendButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  sendIcon: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  recordingStatus: {
    backgroundColor: '#FEF3C7',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  recordingText: {
    fontSize: 14,
    color: '#D97706',
    fontWeight: '600',
  },
  voiceControls: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  voiceDuration: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  voiceButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#EF4444',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  sendVoiceButton: {
    flex: 1,
    backgroundColor: '#10B981',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginLeft: 8,
    alignItems: 'center',
  },
  sendVoiceText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  recordingButton: {
    backgroundColor: '#EF4444',
  },
});

export default SendMessageComp;
