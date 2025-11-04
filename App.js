import * as SplashScreen from 'expo-splash-screen';
import { Asset } from 'expo-asset';
import * as Font from 'expo-font';
import React, { useEffect, useState, useRef } from 'react';
import { StatusBar, StyleSheet, View, Platform } from 'react-native';
import { FontAwesome, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { RootSiblingParent } from 'react-native-root-siblings';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './navigation/AppNavigator';
import NotificationStore from './stores/NotificationStore';
import * as Notifications from 'expo-notifications';
import { Colors } from './constants';
import planStore from './stores/planStore';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

NotificationStore.notificationInitialization();

export default function App() {
  const [isLoadingComplete, setLoadingComplete] = useState(false);
  const responseListener = useRef();
  responseListener.current = Notifications.useLastNotificationResponse();

  async function loadResourcesAsync() {
    await Promise.all([
      Asset.loadAsync([]),
      Font.loadAsync({
        // This is the font that we are using for our tab bar
        ...Ionicons.font,
        ...FontAwesome.font,
        ...FontAwesome5.font,
      }),
    ]);
  }

  function handleLoadingError(error) {
    // In this case, you might want to report the error to your error reporting
    // service, for example Sentry
    console.warn(error);
  }

  /* A notification channel must be created before posting any notifications on Android 8.0 and higher. 
	The channel should ne created as soon as the app starts. All notifications must be assigned to a 
	channel or they won't appear in a published version of the app.	*/
  async function registerForNotificationsAsync() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }
  }

  useEffect(() => {
    try {
      if (
        responseListener.current &&
        responseListener.current.actionIdentifier ===
          Notifications.DEFAULT_ACTION_IDENTIFIER
      ) {
        NotificationStore.reRouteData = {
          route:
            responseListener.current.notification.request.content.data.route,
          type: responseListener.current.notification.request.content.data.type,
          id: responseListener.current.notification.request.identifier,
          planQuestionId:
            responseListener.current.notification.request.content.data
              .planQuestionId || undefined,
        };
      }
    } catch (e) {
      console.log(e);
    }
  }, [responseListener.current]);

  React.useEffect(() => {
    async function loadResources() {
      try {
        await loadResourcesAsync();
      } catch (e) {
        handleLoadingError(e);
      } finally {
        setLoadingComplete(true);
      }
    }
    loadResources();
    registerForNotificationsAsync();
    planStore.removeIrrelevantNotifications();
  }, []);

  if (!isLoadingComplete) {
    return null;
  } else {
    SplashScreen.hideAsync();
  }

  return (
    <RootSiblingParent>
      <SafeAreaProvider>
        <View style={styles.container}>
          <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />
          <AppNavigator />
        </View>
      </SafeAreaProvider>
    </RootSiblingParent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
