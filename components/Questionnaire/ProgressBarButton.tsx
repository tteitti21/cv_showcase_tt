import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Shadow } from 'react-native-shadow-2';
import { Colors, CommonStyles } from '../../constants';

interface props {
  onPress(): any;
  title: string;
  direction?: string;
  multiline?: boolean;
}

const PlainButton = ({ onPress, title, direction, multiline }: props) => (
  <TouchableOpacity onPress={onPress}>
    <View
      style={
        direction == 'row'
          ? styles.ButtonStyleRow
          : multiline
            ? styles.multilineButtonStyle
            : styles.ButtonStyleColumn
      }
    >
      <Text
        maxFontSizeMultiplier={1.2}
        minimumFontScale={1}
        style={{ ...styles.fontStyle }}
      >
        {title}
      </Text>
    </View>
  </TouchableOpacity>
);

const ProgressBarButton = ({
  onPress,
  title,
  direction,
  multiline = false,
}: props) => {
  return (
    <Shadow
      paintInside={true}
      distance={3 * CommonStyles.scalableFontRatio}
      offset={[
        2 * CommonStyles.scalableFontRatio,
        1.6 * CommonStyles.scalableFontRatio,
      ]}
      containerStyle={{
        marginVertical: 9 * CommonStyles.scalableFontRatio,
      }}
      style={styles.androidShadowStyle}
    >
      <PlainButton
        onPress={onPress}
        title={title}
        direction={direction}
        multiline={multiline}
      />
    </Shadow>
  );
};

const styles = StyleSheet.create({
  ButtonStyleRow: {
    height:
      CommonStyles.scalableFontRatio > 1
        ? 40 * Math.pow(CommonStyles.scalableFontRatio, 0.5)
        : 40 * Math.pow(CommonStyles.scalableFontRatio, 1.4),
    justifyContent: 'center',
    width:
      (CommonStyles.screenWidth * 0.4) /
      Math.pow(CommonStyles.heighToWidthRatio, 0.1),
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 3 * CommonStyles.scalableFontRatio,
  },
  ButtonStyleColumn: {
    height:
      CommonStyles.scalableFontRatio > 1
        ? 40 * Math.pow(CommonStyles.scalableFontRatio, 0.5)
        : 40 * Math.pow(CommonStyles.scalableFontRatio, 1.4),
    justifyContent: 'center',
    width:
      CommonStyles.screenWidth *
      0.43 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.5),
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 3 * CommonStyles.scalableFontRatio,
  },
  multilineButtonStyle: {
    height:
      CommonStyles.scalableFontRatio > 1
        ? 55 * Math.pow(CommonStyles.scalableFontRatio, 0.28)
        : 50 * Math.pow(CommonStyles.scalableFontRatio, 0.3),
    justifyContent: 'center',
    width:
      CommonStyles.screenWidth *
      0.43 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.5),
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 3 * CommonStyles.scalableFontRatio,
    paddingHorizontal: '5%',
  },
  fontStyle: {
    color: '#235e5b',
    fontSize: 15.5 * CommonStyles.commonFontRatio,
    textAlign: 'center',
  },
  androidShadowStyle: {
    borderRadius: 6,
    borderBottomEndRadius: 4 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 7 * CommonStyles.scalableFontRatio,
  },
  iosShadowStyle: {
    marginVertical: 9 * CommonStyles.scalableFontRatio,
    borderRadius: 6,
    borderBottomEndRadius: 4 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 7 * CommonStyles.scalableFontRatio,
    shadowColor: Colors.black,
    backgroundColor: Colors.white,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: {
      width: 3,
      height: 3,
    },
  },
});

export default ProgressBarButton;
