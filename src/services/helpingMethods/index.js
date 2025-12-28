import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import { Camera } from 'react-native-vision-camera';

export const requestCameraPermission = async () => {
  const status = await Camera.requestCameraPermission();
  return status === 'authorized';
};
export const storeDataToStorage = async (key, value) => {
  await AsyncStorage.setItem(key, JSON.stringify(value));
};

export const removeDataFromStorage = async key => {
  await AsyncStorage.removeItem(key);
};

export const getDataFromStorage = async value => {
  let data = await AsyncStorage.getItem(value);
  let newData = JSON.parse(data);
  return newData;
};
export const NotificationListner = async navigation => {
  messaging().onNotificationOpenedApp(remoteMessage => {
    console.log(
      'Notification caused app to open from background state:',
      remoteMessage,
    );
    if (remoteMessage.notification) {
    }
  });
  messaging().getInitialNotification(async remoteMessage => {
    console.log('Notification on kill state', remoteMessage);
  });

  // })
  // messaging().setBackgroundMessageHandler(async remoteMessage => {
  //   console.log('Yoooo Message handled in the background!', remoteMessage);
  // });
};
export async function requestUserPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
  }
}

export const sendPushNotification = async message => {
  const FIREBASE_API_KEY = 'AIzaSyAnx7SYyPfTOKW579meWKyNTFCTUxWi2WA';
  let headers = new Headers({
    'Content-Type': 'application/json',
    Authorization: 'key=' + FIREBASE_API_KEY,
  });
  let response = await fetch('https://fcm.googleapis.com/fcm/send', {
    method: 'POST',
    headers,
    body: JSON.stringify(message),
  });
  response = await response.json();
  //console.log("check", message)
  console.log('check');
  //getbadge()
};
