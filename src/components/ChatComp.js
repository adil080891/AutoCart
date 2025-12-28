import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { colors, heightPixel } from '../services';
import VoiceMessageComp from './VoiceMessageComp';

const ChatComp = ({ item }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Function to get tick status for sender messages
  const getTickStatus = () => {
    if (item.id !== 1) return null; // Only show ticks for sender messages

    const readBy = item.readBy || {};
    const currentUserId = item.currentUserId;

    // Get the other user's ID (receiver)
    const otherUserId = Object.keys(readBy).find(uid => uid !== currentUserId);

    if (!otherUserId) {
      // No readBy data yet - single tick (sent)
      return { type: 'single', color: '#999' };
    }

    const isReadByReceiver = readBy[otherUserId];

    if (isReadByReceiver) {
      // Double tick with blue color (seen/read)
      return { type: 'double', color: '#4FC3F7' };
    } else {
      // Double tick with gray color (delivered but not read)
      return { type: 'double', color: '#999' };
    }
  };

  const tickStatus = getTickStatus();

  // Handle voice message playback
  const handlePlayVoiceMessage = async () => {
    if (!item.voiceMessageUrl) return;

    try {
      const VoiceService = require('../services/voiceService').default;

      if (isPlaying) {
        await VoiceService.stopPlaying();
        setIsPlaying(false);
      } else {
        const success = await VoiceService.playVoiceMessage(
          item.voiceMessageUrl,
        );
        if (success) {
          setIsPlaying(true);
          // Simulate playback completion based on duration
          const duration = item.voiceDuration || 5; // Default 5 seconds if no duration
          setTimeout(() => {
            setIsPlaying(false);
          }, duration * 1000);
        } else {
          Alert.alert('Error', 'Failed to play voice message');
        }
      }
    } catch (error) {
      console.error('Error playing voice message:', error);
      Alert.alert('Error', 'Failed to play voice message');
      setIsPlaying(false);
    }
  };

  // Render voice message
  const renderVoiceMessage = () => {
    console.log('Rendering voice message:', {
      voiceUrl: item.voiceMessageUrl,
      duration: item.voiceDuration,
      isSender: item.id === 1,
      messageType: item.messageType,
    });

    return (
      <View style={styles.voiceMessageWrapper}>
        <VoiceMessageComp
          voiceUrl={item.voiceMessageUrl}
          duration={item.voiceDuration || 0}
          isSender={item.id === 1}
          onPlay={() => setIsPlaying(true)}
          onStop={() => setIsPlaying(false)}
        />
      </View>
    );
  };

  return (
    <View>
      {item.id === 1 ? (
        <View
          style={{
            alignSelf: 'flex-end',
            width: '80%',
            padding: 10,
            backgroundColor: colors.white,
            margin: 10,
            borderRadius: 10,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          {item.messageType === 'voice' ? (
            renderVoiceMessage()
          ) : (
            <Text>{item.message}</Text>
          )}
          <View style={styles.messageFooter}>
            <Text style={styles.messageTime}>{item.time}</Text>
            {tickStatus && (
              <Text style={[styles.tickIcon, { color: tickStatus.color }]}>
                {tickStatus.type === 'single' ? '✓' : '✓✓'}
              </Text>
            )}
          </View>
        </View>
      ) : (
        <View
          style={{
            alignSelf: 'flex-start',
            width: '80%',
            padding: 10,
            margin: 10,
            backgroundColor: colors.newPrimary,
            borderRadius: 10,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
        >
          {item.messageType === 'voice' ? (
            renderVoiceMessage()
          ) : (
            <Text>{item.message}</Text>
          )}
          <Text
            style={{
              fontSize: 10,
              color: 'gray',
              alignSelf: 'flex-end',
              marginTop: heightPixel(10),
            }}
          >
            {item.time}
          </Text>
        </View>
      )}
    </View>
  );
};

export default ChatComp;

const styles = StyleSheet.create({
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: heightPixel(5),
  },
  messageTime: {
    fontSize: 10,
    color: 'gray',
    marginRight: 5,
  },
  tickIcon: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  voiceMessageWrapper: {
    marginVertical: 4,
  },
});
