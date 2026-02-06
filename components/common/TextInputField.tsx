import React from 'react';
import type { LayoutChangeEvent, TextInputProps } from 'react-native';
import { Text, TextInput, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { CommonStyles, Colors } from '../../constants';
import { StyleSheet } from 'react-native';

interface props {
  title: string;
  icon?: string;
  error?: string;
  value?: string;
  textInputProps?: TextInputProps;
  width?: any;
  textStyle?: any;
  pointers?: (event: LayoutChangeEvent) => void;
}

export default function TextInputField({
  title,
  icon,
  error,
  textInputProps,
  value,
  width,
  textStyle,
  pointers,
}: props) {
  return (
    <View onLayout={pointers ? pointers : undefined}>
      {title && (
        <Text
          maxFontSizeMultiplier={1.25}
          minimumFontScale={1}
          onLayout={pointers ? pointers : undefined}
          style={
            style
              ? textStyle
              : { ...CommonStyles.inputTitle, color: Colors.black }
          }
        >
          {title}
        </Text>
      )}
      <View
        onLayout={pointers ? pointers : undefined}
        style={
          width
            ? [style.inputContainer, { width: width }]
            : style.inputContainer
        }
      >
        {icon && <FontAwesome5 name={icon} size={20} color={Colors.black} />}
        <TextInput
          onLayout={pointers ? pointers : undefined}
          editable
          multiline={true}
          style={[style.textStyle, { width: icon ? '90%' : '100%' }]}
          value={value}
          {...textInputProps}
        />
      </View>
      {error ? (
        <Text style={CommonStyles.errorMessage}>{error}</Text>
      ) : (
        <View style={{ marginBottom: 10 }} />
      )}
    </View>
  );
}

const style = StyleSheet.create({
  inputContainer: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderColor: Colors.lightGray,
    borderWidth: 1.5 * CommonStyles.scalableFontRatio,
    borderRadius: 3 * CommonStyles.scalableFontRatio,
    paddingHorizontal: 10 * CommonStyles.scalableFontRatio,
    paddingVertical: 8 * CommonStyles.scalableFontRatio,
    maxHeight: 200 * CommonStyles.scalableFontRatio,
  },
  textStyle: {
    fontSize: 14 * CommonStyles.commonFontRatio,
  },
});
