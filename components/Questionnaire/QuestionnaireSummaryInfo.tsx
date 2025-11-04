import React from 'react';
import _ from 'lodash';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

const hypher = new Hypher(finnish);

const QuestionnaireSummaryInfo = () => {
  const title = 'Ohjeet\nyhteenvetosivulle';

  const text =
    'Yhteenvetosivulla on kooste kartoituksen ' +
    'tuloksista. Siitä näet tuloksesi joko yksit' +
    'täisten väittämien osalta tai teemoittain. ' +
    '\n\n' +
    'Teemakooste kertoo, millä elämänalueil' +
    'la sinulla on eniten parannettavaa. Mitä ' +
    'suurempi arvo on, sitä parempi on tilanteesi.';

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.5 }}></View>
      <View style={{ flex: 0.7, justifyContent: 'space-around' }}>
        <Text
          maxFontSizeMultiplier={1.2}
          minimumFontScale={1}
          style={style.titleStyle}
        >
          {title}
        </Text>
      </View>
      <View style={{ flex: 0.13 }}></View>
      <View style={[style.textContainer, { flex: 1.5 }]}>
        <ScrollViewWithIndicator>
          <Text
            maxFontSizeMultiplier={2}
            minimumFontScale={1}
            style={style.textStyle}
            adjustsFontSizeToFit
            android_hyphenationFrequency="full"
          >
            {hypher.hyphenateText(text)}
          </Text>
        </ScrollViewWithIndicator>
      </View>
      <View style={{ flex: 1 }}></View>
    </View>
  );
};

const style = StyleSheet.create({
  textContainer: {
    alignSelf: 'center',
    width:
      CommonStyles.screenWidth *
      0.6 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.4),
  },
  textStyle: {
    lineHeight: 24 * CommonStyles.lineHeight,
    fontSize: 15 * CommonStyles.commonFontRatio,
  },
  titleStyle: {
    color: Colors.titleColor,
    textAlign: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
  },
});

export default QuestionnaireSummaryInfo;
