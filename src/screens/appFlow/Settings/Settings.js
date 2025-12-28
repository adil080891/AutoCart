import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  Switch,
  Image,
} from 'react-native';
import { useSelector } from 'react-redux';
import { auth, database } from '../../../services/config/firebaseConfig';
import GlobalView from '../../../components/GlobalView';
import AppHeader from '../../../components/AppHeader';
import {
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
  appImages,
} from '../../../services';

const Settings = ({ navigation }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    locationServices: true,
    pushNotifications: true,
    emailNotifications: true,
    soundEnabled: true,
    vibrationEnabled: true,
  });
  const [loading, setLoading] = useState(true);

  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    loadUserSettings();
  }, []);

  const loadUserSettings = async () => {
    try {
      if (user?.uid) {
        const settingsRef = database().ref(`users/${user.uid}/settings`);
        const snapshot = await settingsRef.once('value');
        const userSettings = snapshot.val();

        if (userSettings) {
          setSettings(prev => ({ ...prev, ...userSettings }));
        }
      }
    } catch (error) {
      console.error('Error loading user settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = async (key, value) => {
    try {
      const newSettings = { ...settings, [key]: value };
      setSettings(newSettings);

      if (user?.uid) {
        await database().ref(`users/${user.uid}/settings/${key}`).set(value);
      }
    } catch (error) {
      console.error('Error updating setting:', error);
      Alert.alert('Error', 'Failed to update setting. Please try again.');
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await auth().signOut();
            navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
          } catch (error) {
            console.error('Logout error:', error);
            Alert.alert('Error', 'Failed to logout. Please try again.');
          }
        },
      },
    ]);
  };

  const settingsSections = [
    {
      title: 'Notifications',
      items: [
        {
          id: 'notifications',
          title: 'Push Notifications',
          description: 'Receive notifications on your device',
          type: 'switch',
          value: settings.notifications,
          onToggle: value => updateSetting('notifications', value),
        },
        {
          id: 'pushNotifications',
          title: 'Push Notifications',
          description: 'Get notified about new matches and messages',
          type: 'switch',
          value: settings.pushNotifications,
          onToggle: value => updateSetting('pushNotifications', value),
        },
        {
          id: 'emailNotifications',
          title: 'Email Notifications',
          description: 'Receive updates via email',
          type: 'switch',
          value: settings.emailNotifications,
          onToggle: value => updateSetting('emailNotifications', value),
        },
      ],
    },
    {
      title: 'Appearance',
      items: [
        {
          id: 'darkMode',
          title: 'Dark Mode',
          description: 'Switch between light and dark themes',
          type: 'switch',
          value: settings.darkMode,
          onToggle: value => updateSetting('darkMode', value),
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          id: 'locationServices',
          title: 'Location Services',
          description: 'Allow app to access your location',
          type: 'switch',
          value: settings.locationServices,
          onToggle: value => updateSetting('locationServices', value),
        },
        {
          id: 'privacy',
          title: 'Privacy Settings',
          description: 'Manage your privacy preferences',
          type: 'navigate',
          onPress: () =>
            Alert.alert('Privacy', 'Privacy settings coming soon!'),
        },
        {
          id: 'blockedUsers',
          title: 'Blocked Users',
          description: 'Manage blocked users',
          type: 'navigate',
          onPress: () => navigation.navigate('BlockedUsers'),
        },
      ],
    },
    {
      title: 'Sound & Vibration',
      items: [
        {
          id: 'soundEnabled',
          title: 'Sound Effects',
          description: 'Play sounds for notifications',
          type: 'switch',
          value: settings.soundEnabled,
          onToggle: value => updateSetting('soundEnabled', value),
        },
        {
          id: 'vibrationEnabled',
          title: 'Vibration',
          description: 'Vibrate for notifications',
          type: 'switch',
          value: settings.vibrationEnabled,
          onToggle: value => updateSetting('vibrationEnabled', value),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help & Support',
          description: 'Get help and contact support',
          type: 'navigate',
          onPress: () => Alert.alert('Help', 'Help & support coming soon!'),
        },
        {
          id: 'about',
          title: 'About',
          description: 'App version and information',
          type: 'navigate',
          onPress: () =>
            Alert.alert('About', 'HeartBroken v1.0.0\nBuilt with ❤️'),
        },
        {
          id: 'feedback',
          title: 'Send Feedback',
          description: 'Share your thoughts about the app',
          type: 'navigate',
          onPress: () =>
            Alert.alert('Feedback', 'Feedback feature coming soon!'),
        },
      ],
    },
  ];

  const renderSettingItem = item => (
    <TouchableOpacity
      key={item.id}
      style={styles.settingItem}
      onPress={item.onPress}
      disabled={item.type === 'switch'}
    >
      <View style={styles.settingLeft}>
        <View style={styles.settingTextContainer}>
          <Text style={styles.settingTitle}>{item.title}</Text>
          {item.description && (
            <Text style={styles.settingDescription}>{item.description}</Text>
          )}
        </View>
      </View>
      {item.type === 'switch' ? (
        <Switch
          value={item.value}
          onValueChange={item.onToggle}
          trackColor={{ false: colors.lightGray, true: colors.theme }}
          thumbColor={colors.white}
        />
      ) : (
        <Text style={styles.settingArrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  const renderSection = section => (
    <View key={section.title} style={styles.section}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <View style={styles.sectionContent}>
        {section.items.map(renderSettingItem)}
      </View>
    </View>
  );

  return (
    <GlobalView backgroundColor={colors.lightPink}>
      <AppHeader
        title="Settings"
        backgroundColor={colors.lightPink}
        titleColor={colors.black}
        isback
        onPressBack={() => navigation.goBack()}
      />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* User Info Section */}
        <View style={styles.userSection}>
          <Image
            source={user?.photoURL ? { uri: user.photoURL } : appImages.girl1}
            style={styles.userAvatar}
          />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
            <Text style={styles.userEmail}>
              {user?.email || 'user@example.com'}
            </Text>
          </View>
        </View>

        {/* Settings Sections */}
        {settingsSections.map(renderSection)}

        {/* Logout Button */}
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </GlobalView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightPink,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(20),
    backgroundColor: colors.lightPink,
    marginBottom: heightPixel(20),
  },
  userAvatar: {
    width: widthPixel(60),
    height: widthPixel(60),
    borderRadius: widthPixel(30),
    marginRight: widthPixel(15),
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    marginBottom: heightPixel(5),
  },
  userEmail: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
  },
  section: {
    marginBottom: heightPixel(30),
  },
  sectionTitle: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(15),
    paddingHorizontal: widthPixel(20),
  },
  sectionContent: {
    backgroundColor: colors.lightPink,
    borderRadius: widthPixel(10),
    marginHorizontal: widthPixel(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(20),
    backgroundColor: colors.lightPink,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(2),
  },
  settingDescription: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
    lineHeight: fontPixel(16),
  },
  settingArrow: {
    fontSize: fontPixel(20),
    color: colors.gray,
  },
  logoutButton: {
    backgroundColor: colors.theme,
    marginHorizontal: widthPixel(20),
    marginVertical: heightPixel(30),
    paddingVertical: heightPixel(15),
    borderRadius: widthPixel(10),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutButtonText: {
    color: colors.white,
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
  },
});

export default Settings;
