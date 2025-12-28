import Sound from 'react-native-sound';
import { Platform, PermissionsAndroid, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import { StorageService } from './storageService';

// Enable playback in silence mode
Sound.setCategory('Playback');

class VoiceService {
  constructor() {
    this.currentSound = null;
    this.isRecording = false;
    this.recordingPath = null;
    this.recordingStartTime = null;
    this.recordingDuration = 0;
  }

  // Request audio recording permissions
  async requestAudioPermissions() {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Audio Recording Permission',
            message:
              'This app needs access to your microphone to record voice messages.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true; // iOS permissions are handled automatically
  }

  // Start recording voice message
  async startRecording() {
    try {
      // Request permissions first
      const hasPermission = await this.requestAudioPermissions();
      if (!hasPermission) {
        Alert.alert(
          'Permission Required',
          'Microphone permission is required to record voice messages.',
          [{ text: 'OK' }],
        );
        return false;
      }

      // Generate unique file path
      const fileName = `voice_${Date.now()}.m4a`;
      const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      this.recordingPath = filePath;
      this.isRecording = true;
      this.recordingStartTime = Date.now();
      this.recordingDuration = 0;

      console.log('Voice recording started at:', filePath);
      return true;
    } catch (error) {
      console.error('Error starting recording:', error);
      this.isRecording = false;
      this.recordingPath = null;
      return false;
    }
  }

  // Stop recording voice message
  async stopRecording() {
    try {
      if (!this.isRecording || !this.recordingPath) {
        return null;
      }

      this.isRecording = false;
      this.recordingDuration = Math.floor(
        (Date.now() - this.recordingStartTime) / 1000,
      );

      console.log(
        'Voice recording stopped. Duration:',
        this.recordingDuration,
        'seconds',
      );

      return {
        path: this.recordingPath,
        duration: this.recordingDuration,
        fileName: this.recordingPath.split('/').pop(),
      };
    } catch (error) {
      console.error('Error stopping recording:', error);
      return null;
    }
  }

  // Upload voice message to Firebase Storage
  async uploadVoiceMessage(filePath, userId, fileName) {
    try {
      if (!filePath) {
        throw new Error('No file path provided');
      }

      // Check if file exists
      const fileExists = await RNFS.exists(filePath);
      if (!fileExists) {
        throw new Error('Voice file does not exist');
      }

      // Upload to Firebase Storage
      const downloadUrl = await StorageService.uploadVoiceMessage(
        filePath,
        userId,
        fileName,
      );

      console.log('Voice message uploaded successfully:', downloadUrl);
      return downloadUrl;
    } catch (error) {
      console.error('Error uploading voice message:', error);
      throw error;
    }
  }

  // Play voice message
  async playVoiceMessage(voiceUrl) {
    try {
      // Stop any currently playing sound
      if (this.currentSound) {
        this.currentSound.stop();
        this.currentSound.release();
        this.currentSound = null;
      }

      // Create new sound instance
      this.currentSound = new Sound(voiceUrl, '', error => {
        if (error) {
          console.error('Error loading voice message:', error);
          Alert.alert('Error', 'Failed to load voice message');
          return;
        }

        // Play the sound
        this.currentSound.play(success => {
          if (success) {
            console.log('Voice message played successfully');
          } else {
            console.log('Voice message playback failed');
          }
          // Release the sound after playing
          this.currentSound.release();
          this.currentSound = null;
        });
      });

      return true;
    } catch (error) {
      console.error('Error playing voice message:', error);
      Alert.alert('Error', 'Failed to play voice message');
      return false;
    }
  }

  // Stop playing voice message
  async stopPlaying() {
    try {
      if (this.currentSound) {
        this.currentSound.stop();
        this.currentSound.release();
        this.currentSound = null;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error stopping voice playback:', error);
      return false;
    }
  }

  // Check if currently playing
  isPlaying() {
    return this.currentSound !== null;
  }

  // Get recording status
  getRecordingStatus() {
    return {
      isRecording: this.isRecording,
      duration: this.recordingDuration,
      path: this.recordingPath,
    };
  }

  // Clean up resources
  cleanup() {
    if (this.currentSound) {
      this.currentSound.stop();
      this.currentSound.release();
      this.currentSound = null;
    }
    this.isRecording = false;
    this.recordingPath = null;
    this.recordingDuration = 0;
  }
}

// Export singleton instance
export default new VoiceService();
