import React, { useEffect, useState } from 'react';
import { EventRegister } from 'react-native-event-listeners';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { auth } from '../config/firebaseConfig';
import NotificationService from '../notificationService';
import { routes } from '..';
import { AuthNavigation } from './authFlow';
import themeContext from '../config/themeContext';
import DrawerNavigator from './drawerFlow';
import { useColorScheme } from 'react-native';
import { setUser, logout } from '../../redux/Slices/authSlice';

const MyStack = createStackNavigator();
export const MainNavigator = () => {
  const colorScheme = useColorScheme();
  const [mode, setMode] = useState(true);

  useEffect(() => {
    setMode(colorScheme === 'dark' ? true : false);

    let eventListener = EventRegister.addEventListener('changeTheme', data => {
      setMode(data);
    });

    return () => {
      EventRegister.removeEventListener(eventListener);
    };
  }, [colorScheme]);

  const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: mode === true ? '#0000' : '#fff',
    },
  };
  return (
    <themeContext.Provider value={{ mode: mode }}>
      <NavigationContainer theme={MyTheme}>
        <MyStack.Navigator
          // initialRouteName={isAuthenticated ? routes.drawer : routes.auth}

          initialRouteName={routes.auth}
          screenOptions={{
            headerShown: false,
            ...TransitionPresets.SlideFromRightIOS,

            // OPTIONAL fine-tuning
            gestureEnabled: true,
            gestureDirection: 'horizontal',
          }}
        >
          <MyStack.Screen name={routes.auth} component={AuthNavigation} />
          <MyStack.Screen name={routes.drawer} component={DrawerNavigator} />
        </MyStack.Navigator>
      </NavigationContainer>
    </themeContext.Provider>
  );
};
