import notifee, { AndroidImportance } from '@notifee/react-native';

export const triggerNotification = async (title: string, message: string) => {
  try {
    const channelId = await notifee.createChannel({
      id: 'background-fetch-channel',
      name: 'Background Fetch Notifications',
    });

    await notifee.displayNotification({
      title,
      body: message,
      android: {
        channelId,
        smallIcon: 'ic_launcher', // Replace with your app icon name
        importance: AndroidImportance.DEFAULT,
      },
    });
  } catch (error) {
    console.error('Error triggering notification:', error);
  }
};
