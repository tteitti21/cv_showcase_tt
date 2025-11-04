import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import { Shadow } from 'react-native-shadow-2';
import { Colors, CommonStyles } from '../../constants';

interface props {
  onPress(): any;
  title: string;
}

const PlainButton = ({ onPress, title }: Omit<props, 'betweenSpace'>) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.ButtonStyle}>
      <Text
        maxFontSizeMultiplier={1.1}
        minimumFontScale={1}
        style={{ ...styles.fontStyle }}
      >
        {title}
      </Text>
    </View>
  </TouchableOpacity>
);

const ReviewButton = ({ onPress, title }: props) => {
  if (Platform.OS != 'ios')
    return (
      <Shadow
        paintInside={true}
        distance={3.8 * CommonStyles.scalableFontRatio}
        offset={[
          CommonStyles.scalableFontRatio > 1
            ? 2 * CommonStyles.scalableFontRatio
            : 1 + 0.8 * CommonStyles.scalableFontRatio,
          CommonStyles.scalableFontRatio > 1
            ? 1 * CommonStyles.scalableFontRatio
            : 1 + 0.5 * CommonStyles.scalableFontRatio,
        ]}
        containerStyle={{
          marginVertical:
            9 *
            Math.pow(CommonStyles.scalableFontRatio, 0.8) *
            Math.pow(CommonStyles.heighToWidthRatio, 0.7),
        }}
        style={styles.androidShadowStyle}
      >
        <PlainButton onPress={onPress} title={title} />
      </Shadow>
    );
  else
    return (
      <View style={styles.iosShadowStyle}>
        <PlainButton onPress={onPress} title={title} />
      </View>
    );
};

const styles = StyleSheet.create({
  ButtonStyle: {
    height:
      CommonStyles.scalableFontRatio > 1
        ? 80 * Math.pow(CommonStyles.scalableFontRatio, 0.5)
        : 80 * CommonStyles.scalableFontRatio,
    justifyContent: 'center',
    width:
      CommonStyles.screenWidth *
      0.33 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.5),
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 3 * CommonStyles.scalableFontRatio,
  },
  fontStyle: {
    color: Colors.blue,
    fontSize: 19 * CommonStyles.commonFontRatio,
    textAlign: 'center',
  },
  androidShadowStyle: {
    borderRadius: 6,
    borderBottomEndRadius: 4 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 7 * CommonStyles.scalableFontRatio,
  },
  iosShadowStyle: {
    shadowColor: Colors.black,
    borderRadius: 6,
    borderBottomEndRadius: 4 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 7 * CommonStyles.scalableFontRatio,
    shadowOpacity: 0.2,
    marginVertical:
      9 *
      Math.pow(CommonStyles.scalableFontRatio, 0.8) *
      Math.pow(CommonStyles.heighToWidthRatio, 0.7),
    shadowOffset: {
      width: 3,
      height: 3,
    },
  },
});

export default ReviewButton;
