/** Otherwise identical to ProgressBarButton, except shadows are more visible around the whole button. */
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
        maxFontSizeMultiplier={1}
        minimumFontScale={1}
        style={{ ...styles.fontStyle }}
      >
        {title}
      </Text>
    </View>
  </TouchableOpacity>
);

const QuizReviewButton = ({ onPress, title }: props) => {
  if (Platform.OS != 'ios')
    return (
      <Shadow
        paintInside={true}
        distance={5 * CommonStyles.scalableFontRatio}
        offset={[
          1 * CommonStyles.scalableFontRatio,
          1 * CommonStyles.scalableFontRatio,
        ]}
        containerStyle={{
          marginVertical: 9 * CommonStyles.scalableFontRatio,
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
  fontStyle: {
    color: '#235e5b',
    fontSize: 15.5 * CommonStyles.commonFontRatio,
  },
  androidShadowStyle: {
    borderRadius: 6,
  },
  iosShadowStyle: {
    shadowColor: Colors.black,
    shadowOpacity: 0.2,
    shadowOffset: {
      width: 3,
      height: 3,
    },
  },
});

export default QuizReviewButton;
