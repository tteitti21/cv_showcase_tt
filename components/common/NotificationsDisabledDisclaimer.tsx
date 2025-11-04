/* Displays notification permission status and
asks for permission if it's not yet granted. */

import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import * as Notifications from 'expo-notifications';
import { CommonStyles } from '../../constants';

interface props {
  message: string;
}

export default function NotificationsDisabledDisclaimer({ message }: props) {
  const [permission, setPermission] = useState({ granted: true });

  // Implements async clean up because the component may be unrendered in a LoadingOrScreen
  useEffect(() => {
    let isSubscribed = true;
    Notifications.requestPermissionsAsync().then((res) => {
      if (isSubscribed) setPermission(res);
    });
    return () => {
      isSubscribed = false;
    };
  }, []);

  return (
    <View style={CommonStyles.horizontalPadding}>
      {permission.granted ? null : (
        <Text style={{ marginVertical: 15 }}>
          {message ||
            'Notifikaatio-oikeuksia ei ole myönnetty. Laitteen asetuksissa on annettava notifikaatio-oikeudet OmaToimari-sovellukselle, jotta voit saada muistutuksia tapahtumista.'}
        </Text>
      )}
    </View>
  );
}
