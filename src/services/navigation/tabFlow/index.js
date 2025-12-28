import React, { useRef } from 'react';
import {
  StyleSheet,
  Image,
  View,
  TouchableOpacity,
  Platform,
  I18nManager,
  Animated,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { DashboardStack } from '../appFlow/dashboardStack';
import { FavoriteStack } from '../appFlow/favoriteStack';
import { ProfileStack } from '../appFlow/profileStack';
import { appIcons, colors } from '../../utilities';
import { heightPixel, hp, routes, widthPixel } from '../../constants';
import ScanScreen from '../appFlow/../../../screens/appFlow/ScanScreen/ScanScreen';

const Tab = createBottomTabNavigator();

// Global animated value for tab bar
let tabBarTranslateY = new Animated.Value(0);

const tabArray = [
  {
    route: 'Dashboard',
    icon: appIcons.dashboardTab,
    icon2: appIcons.dashboardTab0,
    component: DashboardStack,
    color: colors.theme,
  },
  {
    route: 'ScanScreen',
    icon: appIcons.Scanner,
    icon2: appIcons.Scanner0,
    component: ScanScreen,
    color: colors.theme,
  },
  // {
  //   route: 'Post',
  //   icon: appIcons.post,
  //   icon2: appIcons.post,
  //   component: PostScreen,
  //   color: colors.theme,
  // },
  // {
  //   route: 'Community',
  //   icon: appIcons.community,
  //   icon2: appIcons.community,
  //   component: CummunityScreen,
  //   color: colors.theme,
  // },
  // {
  //   route: 'Profile',
  //   icon: appIcons.profileTab,
  //   icon2: appIcons.profileTab,
  //   component: ProfileStack,
  //   color: colors.theme,
  // },
];

const TabButton = props => {
  const { item, onPress, accessibilityState } = props;
  const focused = accessibilityState.selected;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={[styles.container]}
    >
      <View style={[styles.btn]}>
        <Image
          resizeMode="stretch"
          source={focused ? item.icon : item.icon2}
          style={[styles.tabIcon, ,]}
          key={`${item.route}-${focused}`}
        />
      </View>
    </TouchableOpacity>
  );
};

export function TabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName={'Dashboard'}
      // initialRouteName={'Favorite'}
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.barStyle,
          {
            transform: [{ translateY: tabBarTranslateY }],
          },
        ],
      }}
    >
      {tabArray.map((item, index) => {
        return (
          <Tab.Screen
            key={index}
            name={item.route}
            component={item.component}
            options={{
              tabBarShowLabel: false,
              tabBarButton: props => <TabButton {...props} item={item} />,
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
}

// Export the animated value so other screens can use it
export { tabBarTranslateY };

const styles = StyleSheet.create({
  barStyle: {
    // backgroundColor: colors.white,
    backgroundColor: '#F9FAFB',
    height: heightPixel(75),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabIcon: {
    width: widthPixel(25),
    height: widthPixel(25),
    maxWidth: widthPixel(25),
    maxHeight: widthPixel(25),
    resizeMode: 'contain',
  },
  container: {
    width: widthPixel(75),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: widthPixel(50),
    height: widthPixel(50),
  },
  dotStyle: {
    width: 5,
    height: 5,
    borderRadius: 5,
    top: -18,
    backgroundColor: colors.theme,
  },
});
