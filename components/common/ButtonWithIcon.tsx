import React from 'react';
import type { LayoutChangeEvent, TextStyle, ViewStyle } from 'react-native';
import { Text, TouchableOpacity, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors, CommonStyles } from '../../constants';

interface props {
  title: string;
  icon?: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  pointers?: (event: LayoutChangeEvent) => void;
}

export default function ButtonWithIcon({
  title,
  icon,
  onPress,
  disabled = false,
  color,
  style,
  textStyle,
  pointers,
}: props) {
  return (
    <TouchableOpacity
      style={{
        ...CommonStyles.defaultButton,
        opacity: disabled || false ? 0.5 : 1,
        backgroundColor: color || Colors.blue,
        borderRadius: 5 * CommonStyles.scalableFontRatio,
        alignItems: 'center',
        ...style,
      }}
      disabled={disabled || false}
      onPress={onPress}
      onLayout={pointers ? pointers : undefined}
    >
      {icon && (
        <FontAwesome5
          name={icon}
          size={22 * CommonStyles.scalableFontRatio}
          color={Colors.white}
          style={{ paddingHorizontal: 4 * CommonStyles.scalableFontRatio }}
        />
      )}
      {title !== '' && (
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          onLayout={pointers ? pointers : undefined}
          style={[CommonStyles.defaultButtonText, textStyle]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
