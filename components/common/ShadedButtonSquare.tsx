import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Platform,
} from 'react-native';
import { Shadow } from 'react-native-shadow-2';
import { CommonStyles, Colors } from '../../constants';
import LogoCommon from './LogoCommon';

interface props {
  onPress: () => void;
  icon?:
    | 'main'
    | 'survey'
    | 'databank'
    | 'plan'
    | 'calendar'
    | 'exercise'
    | 'profile'
    | 'health'
    | 'mentality'
    | 'everydaycontrol'
    | 'finance'
    | 'performance'
    | 'social';
  text: string;
  numberOfLines?: number;
}

const PlainButton = ({
  onPress,
  icon,
  text,
  numberOfLines,
}: Required<Omit<props, 'icon'>> & Pick<props, 'icon'>) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.menuItemBoxStyle}>
      {icon && (
        <View style={{ flex: 1, width: '90%', justifyContent: 'flex-end' }}>
          <LogoCommon icon={icon} button />
        </View>
      )}
      <Text
        adjustsFontSizeToFit
        numberOfLines={numberOfLines}
        maxFontSizeMultiplier={1.1}
        minimumFontScale={0.9}
        style={styles.menuItemStyle}
      >
        {text}
      </Text>
    </View>
  </TouchableOpacity>
);

export default function ShadedButtonSquare({
  onPress,
  icon,
  text,
  numberOfLines = 2,
}: props) {
  if (Platform.OS != 'ios')
    return (
      <Shadow
        distance={3.8 * CommonStyles.scalableFontRatio}
        paintInside={true}
        offset={[
          CommonStyles.scalableFontRatio > 1
            ? 2 * CommonStyles.scalableFontRatio
            : 1 + 0.8 * CommonStyles.scalableFontRatio,
          CommonStyles.scalableFontRatio > 1
            ? 1 * CommonStyles.scalableFontRatio
            : 1 + 0.5 * CommonStyles.scalableFontRatio,
        ]}
        startColor={'#cacaca'}
        style={styles.androidShadowStyle}
      >
        <PlainButton
          onPress={onPress}
          icon={icon}
          text={text}
          numberOfLines={numberOfLines}
        />
      </Shadow>
    );
  else
    return (
      <View style={styles.iosShadowStyle}>
        <PlainButton
          onPress={onPress}
          icon={icon}
          text={text}
          numberOfLines={numberOfLines}
        />
      </View>
    );
}

const styles = StyleSheet.create({
  menuItemBoxStyle: {
    backgroundColor: Colors.white,
    borderRadius: 6 * CommonStyles.scalableFontRatio,
    justifyContent: 'center',
    alignItems: 'center',
    width: CommonStyles.screenHeight * 0.16,
    height: CommonStyles.screenHeight * 0.16,
    margin: '-1%',
  },
  menuItemStyle: {
    color: Colors.blue,
    letterSpacing: -0.3,
    textAlign: 'center',
    alignSelf: 'center',
    alignContent: 'center',
    fontSize: CommonStyles.commonFontRatio * 13,
    paddingTop: '4%',
    flex: 0.5,
    paddingEnd: '2%',
    top: '-1.5%',
  },
  androidShadowStyle: {
    borderRadius: 6 * CommonStyles.scalableFontRatio,
    borderBottomEndRadius: 7 * CommonStyles.scalableFontRatio,
    borderTopEndRadius: 6 * CommonStyles.scalableFontRatio,
  },
  iosShadowStyle: {
    shadowColor: Colors.black,
    backgroundColor: Colors.white,
    shadowOpacity: 0.2,
    shadowRadius: 7,
    shadowOffset: {
      width: 6,
      height: 6,
    },
  },
});
