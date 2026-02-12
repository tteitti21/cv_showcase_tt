import React, { useLayoutEffect, type ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { CommonStyles } from '../../constants';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

interface props {
  title?: string;
  disableScroll?: boolean;
  icon?: string;
  disableHorizontalPadding?: boolean;
  children?: ReactNode;
  style?: ViewStyle;
}

export default function SubScreenContainer({
  icon,
  title,
  disableScroll = false,
  children,
  style,
}: props) {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <View style={CommonStyles.iconWithLabelContainer}>
          <FontAwesome5
            name={icon}
            size={30 * CommonStyles.scalableFontRatio}
            solid
          />
          <Text style={CommonStyles.smallTitleText}> {title}</Text>
        </View>
      ),
      headerTitleStyle: {
        marginTop: 100 * CommonStyles.scalableFontRatio,
      },
    });
  }, [navigation]);

  if (disableScroll) {
    return (
      <SafeAreaView style={[CommonStyles.container, style]}>
        {children}
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={[CommonStyles.container, style]}>
      <ScrollView keyboardShouldPersistTaps={'handled'}>{children}</ScrollView>
    </SafeAreaView>
  );
}
