import React from 'react';
import { Shadow } from 'react-native-shadow-2';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Platform,
} from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import { FontAwesome5 } from '@expo/vector-icons';

interface shadedButtonProps {
  text: string;
  onPress: () => void;
  buttonSpacing?: number;
  buttonHeight?: number;
  buttonWidth?: number;
  plusIcon?: boolean;
}

/* Text = text shown on the button
onPress = onPress
buttonSpacing = space between buttons if there are multiple
buttonHeight = height of the button
buttonWidth = width of the button */

const PlainButton = ({
  onPress,
  buttonHeight,
  buttonWidth,
  text,
  plusIcon,
}: Omit<Required<shadedButtonProps>, 'buttonSpacing'>) => (
  <TouchableOpacity onPress={onPress}>
    <View
      style={[
        shadedButtonStyles.viewStyle,
        {
          height: buttonHeight * Number(CommonStyles.scalableFontRatio),
          width: buttonWidth * CommonStyles.screenWidth,
          flexDirection: 'row',
          alignItems: 'center',
        },
      ]}
    >
      {plusIcon && (
        <FontAwesome5
          name={'plus'}
          size={15 * Math.pow(CommonStyles.scalableFontRatio, 0.8)}
          color={Colors.purpleLight}
        />
      )}
      <Text
        maxFontSizeMultiplier={1.1}
        minimumFontScale={1}
        adjustsFontSizeToFit
        style={shadedButtonStyles.textStyle}
      >
        {text}
      </Text>
    </View>
  </TouchableOpacity>
);

const ShadedButton = ({
  text,
  onPress,
  buttonSpacing = 0,
  buttonHeight = 37,
  buttonWidth = 0.6,
  plusIcon = false,
}: shadedButtonProps) => {
  if (Platform.OS != 'ios')
    return (
      <Shadow
        containerStyle={{
          alignSelf: 'center',
          paddingBottom: buttonSpacing,
        }}
        distance={3 * CommonStyles.scalableFontRatio}
        offset={[
          2 * CommonStyles.scalableFontRatio,
          1.6 * CommonStyles.scalableFontRatio,
        ]}
        style={shadedButtonStyles.androidShadowStyle}
      >
        <PlainButton
          onPress={onPress}
          buttonHeight={buttonHeight}
          buttonWidth={buttonWidth}
          text={text}
          plusIcon={plusIcon}
        />
      </Shadow>
    );
  else
    return (
      <View
        style={[
          shadedButtonStyles.iosShadowStyle,
          { marginBottom: 4 + buttonSpacing },
        ]}
      >
        <PlainButton
          onPress={onPress}
          buttonHeight={buttonHeight}
          buttonWidth={buttonWidth}
          text={text}
          plusIcon={plusIcon}
        />
      </View>
    );
};

const shadedButtonStyles = StyleSheet.create({
  viewStyle: {
    backgroundColor: Colors.white,
    justifyContent: 'center',
    borderRadius: 3 * CommonStyles.scalableFontRatio,
  },
  textStyle: {
    textAlign: 'center',
    fontSize: 15.5 * CommonStyles.commonFontRatio,
    color: Colors.planText,
    paddingBottom: 3,
    marginHorizontal: '3%',
  },
  iosShadowStyle: {
    shadowColor: Colors.black,
    backgroundColor: Colors.white,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: {
      width: 3,
      height: 3,
    },
    borderRadius: 6,
    borderBottomEndRadius: 4 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 7 * CommonStyles.scalableFontRatio,
    alignSelf: 'center',
  },
  androidShadowStyle: {
    borderRadius: 6,
    borderBottomEndRadius: 4 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 7 * CommonStyles.scalableFontRatio,
  },
});

export default ShadedButton;
