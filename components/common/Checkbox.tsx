import React from 'react';
import {
  StyleSheet,
  ImageBackground,
  View,
  TouchableOpacity,
} from 'react-native';
import type { ViewStyle } from 'react-native';
import { CommonStyles } from '../../constants';

interface props {
  /**
   * Value indicating if the checkbox should be rendered as checked or not.
   * @default false
   */
  value?: boolean;
  /**
   * Callback that is invoked when the user presses the checkbox.
   * @param value A boolean indicating the new checked state of the checkbox.
   */
  onValueChange?: (value: boolean) => void;
  boxStyle?: ViewStyle;
  checkMarkColor?: 'white' | 'cyan' | 'purpleLight';
  disabled?: boolean;
  iconStyle?: ViewStyle;
  disabledFunction?: () => void;
}

const checkMarkCyan = require('../../assets/images/icons/correctIcon.png');
const checkMarkWhite = require('../../assets/images/icons/correctIconWhite.png');
const checkMarkPurpleLight = require('../../assets/images/icons/correctIconPurpleLight.png');

export default class CheckBox extends React.PureComponent<props> {
  private handleChange = () => {
    this.props.onValueChange?.(!this.props.value);
  };

  render() {
    const {
      onValueChange,
      value,
      boxStyle,
      checkMarkColor = 'white',
      disabled = false,
      iconStyle,
      disabledFunction = undefined,
    } = this.props;

    return (
      <TouchableOpacity
        onPress={!disabled ? this.handleChange : disabledFunction}
        activeOpacity={disabled ? 1 : undefined}
      >
        <View style={[styles.box, boxStyle && { ...boxStyle }]}>
          {value && (
            <ImageBackground
              source={
                checkMarkColor == 'white'
                  ? checkMarkWhite
                  : checkMarkColor == 'purpleLight'
                    ? checkMarkPurpleLight
                    : checkMarkCyan
              }
              style={[styles.iconAreaStyle, iconStyle && { ...iconStyle }]}
              imageStyle={{ resizeMode: 'contain' }}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  }
}

const styles = StyleSheet.create({
  box: {
    width: 35 * CommonStyles.scalableFontRatio,
    height: 35 * CommonStyles.scalableFontRatio,
    borderColor: 'black',
    borderWidth: 1.5 * CommonStyles.scalableFontRatio,
  },
  iconAreaStyle: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
    bottom: '24%',
    left: '20%',
    transform: [{ scale: 1.25 }],
  },
});
