import React, { useEffect } from 'react';
import { SafeAreaView, LogBox, View, Text } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import './src/i18Next';
import { Camera } from 'react-native-vision-camera';

LogBox.ignoreLogs(['Warning: ...']);
LogBox.ignoreAllLogs();

// Import MainNavigator with error handling
let MainNavigator;
try {
  const navigationModule = require('./src/services/navigation');
  MainNavigator = navigationModule.MainNavigator;
} catch (error) {
  console.error('Error importing MainNavigator:', error);
  // Fallback component
  MainNavigator = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Navigation Error - Check Console</Text>
    </View>
  );
}

const persistor = persistStore(store);

const App = () => {
  const requestPermission = async () => {
    const status = await Camera.requestCameraPermission();
    console.log('Camera permission:', status);
  };
  useEffect(() => {
    requestPermission();
  }, []);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <View style={{ flex: 1 }}>
          <MainNavigator />
        </View>
      </PersistGate>
    </Provider>
  );
};

export default App;
