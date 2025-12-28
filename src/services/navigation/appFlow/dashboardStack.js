import React, { Component } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { routes } from '../../constants';
import * as App from '../../../screens/appFlow';
import CarDetailScreen from '../../../screens/appFlow/CardDetailScreen/CarDetailScreen';
import ImageViewerScreen from '../../../screens/appFlow/ImageViewerScreen/ImageViewerScreen';

const MyStack = createStackNavigator();
export class DashboardStack extends Component {
  render() {
    return (
      <MyStack.Navigator
        initialRouteName={routes.dashboard}
        screenOptions={{ headerShown: false }}
      >
        <MyStack.Screen name={routes.dashboard} component={App.Dashboard} />
      </MyStack.Navigator>
    );
  }
}
