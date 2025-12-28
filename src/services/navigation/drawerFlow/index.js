import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import { routes } from '../../constants';
import { TabNavigator } from '../tabFlow';
import { DrawerScreen } from '../../../screens/appFlow';
import MatchScreen from '../../../screens/appFlow/MatchScreen/MatchScreen';
import ChatScreen from '../../../screens/appFlow/ChatScreen/ChatScreen';
import FriendProfile from '../../../screens/appFlow/FriendProfile/FriendProfile';
import EditProfile from '../../../screens/appFlow/EditProfile/EditProfile';
import BlockedUsers from '../../../screens/appFlow/BlockedUsers/BlockedUsers';
import ContactScreen from '../../../screens/appFlow/ContactScreen/ContactScreen';
import PostComposer from '../../../screens/appFlow/PostComposer/PostComposer';
import Settings from '../../../screens/appFlow/Settings/Settings';
import MyPosts from '../../../screens/MyPosts/MyPosts';
import CarDetailScreen from '../../../screens/appFlow/CardDetailScreen/CarDetailScreen';
import ImageViewerScreen from '../../../screens/appFlow/ImageViewerScreen/ImageViewerScreen';
import AllImagesScreen from '../../../screens/appFlow/AllImagesScreen/AllImagesScreen';
import CreateAd from '../../../screens/appFlow/CreateAd/CreateAd';
import VideoViewer from '../../../screens/appFlow/VideoViewer/VideoViewer';
import ScannerDetail from '../../../screens/appFlow/ScannerDetail/ScannerDetail';

const Stack = createStackNavigator();

const DrawerNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={routes.tab}
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,

        // OPTIONAL fine-tuning
        // gestureEnabled: true,
        gestureDirection: 'horizontal',
        // gestureEnabled: true,
      }}
    >
      <Stack.Screen name={routes.tab} component={TabNavigator} />
      <Stack.Screen name={routes.matchScreen} component={MatchScreen} />
      <Stack.Screen name={routes.chatScreen} component={ChatScreen} />
      <Stack.Screen name={routes.friendProfile} component={FriendProfile} />
      <Stack.Screen name={routes.editProfile} component={EditProfile} />
      <Stack.Screen name={routes.blockedUsers} component={BlockedUsers} />
      <Stack.Screen name={routes.contactScreen} component={ContactScreen} />
      <Stack.Screen name={routes.postComposer} component={PostComposer} />
      <Stack.Screen name={routes.myPosts} component={MyPosts} />
      <Stack.Screen name={routes.carDetail} component={CarDetailScreen} />
      <Stack.Screen name={routes.imageViewer} component={ImageViewerScreen} />
      <Stack.Screen name={routes.allImages} component={AllImagesScreen} />
      <Stack.Screen name={routes.createAd} component={CreateAd} />
      <Stack.Screen name={routes.VideoViewer} component={VideoViewer} />
      <Stack.Screen name={routes.ScannerDetail} component={ScannerDetail} />
    </Stack.Navigator>
  );
};

export default DrawerNavigator;
