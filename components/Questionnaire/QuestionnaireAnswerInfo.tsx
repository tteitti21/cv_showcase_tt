import React from 'react';
import _ from 'lodash';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

const hypher = new Hypher(finnish);

interface props {
  count: number;
}

const QuestionnaireAnswerInfo = ({ count }: props) => {
  const title = 'Ohjeet\nOmaToimari-kartoituksen\nlaadintaan';

  const infoText =
    `Kartoitus koostuu ${count} väittämästä, joissa ` +
    'toimintakykyä arvioidaan asteikolla 1-10. ' +
    'Arvo 1 kuvaa tilannetta, jossa koet, että ' +
    'asiassa on paljon kehitettävää ja arvo 10 ' +
    'tilannetta, jossa asiat ovat mahdollisimman ' +
    'hyvin.' +
    '\n\n' +
    'Valitse asteikolta arvo, joka parhaiten ' +
    'kuvaa tilannettasi.' +
    '\n\n' +
    'Jos täytät uudelleenkartoitusta, alla näkyy ' +
    'arvo, jonka olet antanut edellisellä kerralla.';

  return (
    <View style={[style.mainContent, { flex: 1, flexDirection: 'column' }]}>
      <View style={{ flex: 0.5 }}></View>
      <View style={{ flex: 0.7, justifyContent: 'space-around' }}>
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          style={style.titleStyle}
        >
          {title}
        </Text>
      </View>
      <View style={{ flex: 0.2 }}></View>
      <View style={[style.textContainer, { flex: 2 }]}>
        <ScrollViewWithIndicator>
          <Text
            maxFontSizeMultiplier={2}
            minimumFontScale={1}
            style={{ ...style.textStyle }}
            adjustsFontSizeToFit
            android_hyphenationFrequency="full"
          >
            {hypher.hyphenateText(infoText)}
          </Text>
        </ScrollViewWithIndicator>
      </View>
      <View style={{ flex: 0.6 }}></View>
    </View>
  );
};

const style = StyleSheet.create({
  mainContent: {
    alignSelf: 'center',
    width:
      CommonStyles.screenWidth *
      0.6 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.4),
  },
  textContainer: {
    alignSelf: 'center',
  },
  titleStyle: {
    color: Colors.titleColor,
    textAlign: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
  },
  textStyle: {
    lineHeight: 24 * CommonStyles.lineHeight,
    fontSize: 15 * CommonStyles.commonFontRatio,
  },
});

export default QuestionnaireAnswerInfo;
