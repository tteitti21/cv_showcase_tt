import React from 'react';
import _ from 'lodash';
import { StyleSheet, Text, View } from 'react-native';
import { CommonStyles, Colors } from '../../constants';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

const hypher = new Hypher(finnish);

const QuestionnairePlanInfo = () => {
  const title = 'Ohjeet suunnitelman\nlaadintaan';

  const text1_1 =
    'Suunnitelman tarkoituksena on auttaa ' +
    'sinua määrittelemään asioita, joita sinun ' +
    'kannattaa harjoitella oman toimintakykysi ' +
    'edistämiseksi.';

  const text1_2 =
    'Seuraavalla sivulla voit valita kerrallaan ' + '1-3 kehitettävää asiaa.';

  const text1_3 = 'Määrittele jokaiseen valitsemaasi asiaan ' + 'liittyen';

  const text2 =
    '\n' +
    'Voit miettiä tavoitteitasi ja niihin liittyviä ' +
    'harjoituksia vaikkapa yhdessä tukihenkilösi ' +
    'kanssa.';

  const listTexts = [
    ['a) ', 'Millaista muutosta tavoittelet'],
    ['b) ', 'Mitä konkreettista teet tavoitteen saavuttamiseksi'],
    [
      'c) ',
      'Mistä konkreettisista muutoksista huomaat, että olet saavuttanut tavoitteen',
    ],
  ];

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.3 }}></View>
      <View style={{ flex: 1.3 }}>
        <Text
          maxFontSizeMultiplier={1.0}
          minimumFontScale={1}
          style={style.titleStyle}
        >
          {title}
        </Text>
        <ScrollViewWithIndicator style={{ width: '90%', alignSelf: 'center' }}>
          <View style={style.textContainer}>
            <Text
              style={style.textStyle2}
              adjustsFontSizeToFit
              android_hyphenationFrequency="full"
            >
              {hypher.hyphenateText(text1_1)}
            </Text>
            <Text
              style={style.textStyle2}
              adjustsFontSizeToFit
              android_hyphenationFrequency="full"
            >
              {hypher.hyphenateText(text1_2)}
            </Text>
            <Text
              style={style.textStyle}
              adjustsFontSizeToFit
              android_hyphenationFrequency="full"
            >
              {hypher.hyphenateText(text1_3)}
            </Text>
            {listTexts.map((e, index) => (
              <View style={style.listContainer} key={index}>
                <Text adjustsFontSizeToFit style={style.textStyle}>
                  {e[0]}
                </Text>
                <Text
                  adjustsFontSizeToFit
                  style={[style.textStyle, { flex: 1 }]}
                >
                  {e[1]}
                </Text>
              </View>
            ))}
            <Text
              style={style.textStyle3}
              adjustsFontSizeToFit
              android_hyphenationFrequency="full"
            >
              {hypher.hyphenateText(text2)}
            </Text>
          </View>
        </ScrollViewWithIndicator>
      </View>
      <View style={{ flex: 0.3 }}></View>
    </View>
  );
};

const style = StyleSheet.create({
  listContainer: {
    flexDirection: 'row',
  },
  titleStyle: {
    textAlign: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
    color: Colors.titleColor,
    marginBottom: 20 * CommonStyles.heighToWidthRatio,
    bottom: (40 * 1) / Math.pow(CommonStyles.heighToWidthRatio, 5),
  },
  textContainer: {
    width:
      CommonStyles.scalableFontRatio > 1
        ? CommonStyles.screenWidth *
          0.6 *
          Math.pow(CommonStyles.heighToWidthRatio, 0.4)
        : '90%',
    alignSelf: 'center',
  },
  textStyle: {
    lineHeight: 20 * CommonStyles.lineHeight,
    fontSize: 14.5 * CommonStyles.commonFontRatio,
  },
  textStyle2: {
    lineHeight: 20 * CommonStyles.lineHeight,
    fontSize: 14.5 * CommonStyles.commonFontRatio,
    paddingBottom:
      CommonStyles.scalableFontRatio < 1
        ? 10 * CommonStyles.lineHeight
        : 20 * CommonStyles.lineHeight,
  },
  textStyle3: {
    lineHeight: 20 * CommonStyles.lineHeight,
    fontSize: 14.5 * CommonStyles.commonFontRatio,
    marginTop:
      CommonStyles.scalableFontRatio < 1 ? -10 * CommonStyles.lineHeight : 0,
  },
});

export default QuestionnairePlanInfo;
