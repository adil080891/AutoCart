import React from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';

import { routes } from '../../constants';
import * as Auth from '../../../screens/authFlow';

const AuthStack = createStackNavigator();

export const AuthNavigation = () => {
  return (
    <AuthStack.Navigator
      initialRouteName={routes.welcome}
      screenOptions={{
        headerShown: false,
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,

        // OPTIONAL fine-tuning
        // gestureEnabled: true,
        gestureDirection: 'horizontal',
        // cardStyleInterpolator: CardStyleInterpolators.forFadeFromCenter,
      }}
    >
      <AuthStack.Screen name={routes.welcome} component={Auth.WelcomeScreen} />
      <AuthStack.Screen
        name={routes.onBoarding}
        component={Auth.OnboardingScreen}
      />
    </AuthStack.Navigator>
  );
};
