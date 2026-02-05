import React, { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Colors, CommonStyles } from '../../constants';

interface props {
  startAsync: (() => Promise<any>) | (() => void);
  showError?: boolean;
  children: ReactNode;
}

export default function LoadingOrScreen({
  startAsync,
  showError = true,
  children,
}: props) {
  const [isLoadingComplete, setLoadingComplete] = useState(false);
  const [errorMessages, setErrorMessages] = useState<any>();

  async function runAwaitFunctions() {
    try {
      await startAsync();
    } catch (error) {
      setErrorMessages(error);
    } finally {
      setLoadingComplete(true);
    }
  }

  useEffect(() => {
    runAwaitFunctions();
  }, []);

  if (!isLoadingComplete) {
    return (
      <View style={CommonStyles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.tintColorDark} />
      </View>
    );
  }
  if (showError && errorMessages) {
    return (
      <View style={CommonStyles.centerContainer}>
        <Text style={CommonStyles.errorMessage}>
          {Object.keys(errorMessages).indexOf('detail') !== -1
            ? errorMessages.detail
            : ''}
          {Object.keys(errorMessages).indexOf('non_field_errors') !== -1
            ? errorMessages.non_field_errors
            : ''}
        </Text>
      </View>
    );
  }
  return <View style={{ height: '100%', width: '100%' }}>{children}</View>;
}
