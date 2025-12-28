import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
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

const BlockedUsers = ({ navigation }) => {
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    loadBlockedUsers();
  }, []);

  const loadBlockedUsers = async () => {
    try {
      setLoading(true);
      const userRef = database().ref(`users/${user?.uid}/blockedUsers`);
      const snapshot = await userRef.once('value');
      const blockedData = snapshot.val();

      if (blockedData) {
        const blockedList = Object.keys(blockedData).map(userId => ({
          id: userId,
          ...blockedData[userId],
        }));
        setBlockedUsers(blockedList);
      }
    } catch (error) {
      console.error('Error loading blocked users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnblock = (userId, userName) => {
    Alert.alert(
      'Unblock User',
      `Are you sure you want to unblock ${userName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unblock',
          style: 'destructive',
          onPress: () => unblockUser(userId),
        },
      ],
    );
  };

  const unblockUser = async userId => {
    try {
      // Remove from blocked users
      await database()
        .ref(`users/${user?.uid}/blockedUsers/${userId}`)
        .remove();

      // Update local state
      setBlockedUsers(prev => prev.filter(user => user.id !== userId));

      Alert.alert('Success', 'User has been unblocked');
    } catch (error) {
      console.error('Error unblocking user:', error);
      Alert.alert('Error', 'Failed to unblock user. Please try again.');
    }
  };

  const renderBlockedUser = ({ item }) => (
    <View style={styles.userItem}>
      <View style={styles.userInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.name?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{item.name || 'Unknown User'}</Text>
          <Text style={styles.blockedDate}>
            Blocked on {new Date(item.blockedAt).toLocaleDateString()}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.unblockButton}
        onPress={() => handleUnblock(item.id, item.name)}
      >
        <Text style={styles.unblockText}>Unblock</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No Blocked Users</Text>
      <Text style={styles.emptySubtitle}>
        Users you block will appear here. You can unblock them anytime.
      </Text>
    </View>
  );

  if (loading) {
    return (
      <GlobalView backgroundColor={colors.white}>
        <AppHeader
          title="Blocked Users"
          backgroundColor={colors.white}
          titleColor={colors.black}
          isback
          onPressBack={() => navigation.goBack()}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.theme} />
          <Text style={styles.loadingText}>Loading blocked users...</Text>
        </View>
      </GlobalView>
    );
  }

  return (
    <GlobalView backgroundColor={colors.white}>
      <AppHeader
        title="Blocked Users"
        backgroundColor={colors.white}
        titleColor={colors.black}
        isback
        onPressBack={() => navigation.goBack()}
      />

      <FlatList
        data={blockedUsers}
        renderItem={renderBlockedUser}
        keyExtractor={item => item.id}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </GlobalView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: heightPixel(10),
    fontSize: fontPixel(16),
    color: colors.gray,
  },
  listContainer: {
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(20),
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(15),
    marginBottom: heightPixel(10),
    borderRadius: widthPixel(8),
    borderWidth: 1,
    borderColor: colors.lightGray,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: widthPixel(50),
    height: widthPixel(50),
    borderRadius: widthPixel(25),
    backgroundColor: colors.theme,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: widthPixel(15),
  },
  avatarText: {
    fontSize: fontPixel(18),
    fontFamily: fontFamily.appTextBold,
    color: colors.white,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.black,
    marginBottom: heightPixel(2),
  },
  blockedDate: {
    fontSize: fontPixel(12),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
  },
  unblockButton: {
    backgroundColor: colors.theme,
    paddingVertical: heightPixel(8),
    paddingHorizontal: widthPixel(15),
    borderRadius: widthPixel(6),
  },
  unblockText: {
    fontSize: fontPixel(14),
    fontFamily: fontFamily.appTextSemiBold,
    color: colors.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: widthPixel(40),
    paddingVertical: heightPixel(60),
  },
  emptyTitle: {
    fontSize: fontPixel(20),
    fontFamily: fontFamily.appTextBold,
    color: colors.black,
    marginBottom: heightPixel(10),
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: fontPixel(16),
    fontFamily: fontFamily.appTextMedium,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: fontPixel(24),
  },
});

export default BlockedUsers;

