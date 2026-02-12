import React from 'react';
import _ from 'lodash';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import QuestionnaireSummaryGraph from './QuestionnaireSummaryGraph';
import type { QuestionWithAnswer } from '../../types/Questionnaire';
import { ScalingMultipliers as SM } from '../../constants';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

interface props {
  questionnaireAnwsers: Omit<QuestionWithAnswer, 'questionPresentation'>[];
  infoDataScreenOpenFunct: (
    val: (string | QuestionWithAnswer[])[],
    name: string
  ) => void;
  history?: boolean;
}

const text =
  'Sait valmiiksi toimintakykykartoituksen – ' +
  'hieno juttu! Tutustu rauhassa alla olevaan ' +
  'yhteenvetoon ja etene sitten suunnitelman ' +
  'laadintaan.';

const historyText =
  'Alla on edellisen toimintakykymittauksen teemakohtaiset ' + 'keskiarvot. ';
const QuestionnairePreviewContent = (props: props) => {
  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      {/* 1. Space at the top*/}
      <View style={{ flex: 0.35 }}></View>

      <View style={{ flex: 3.35 }}>
        {/* 2. Title*/}
        <View
          style={{
            flex: 0.5,
            justifyContent: 'flex-end',
            bottom: (30 * 1) / Math.pow(CommonStyles.heighToWidthRatio, 3),
          }}
        >
          <Text
            maxFontSizeMultiplier={1}
            minimumFontScale={1}
            style={style.titleTextStyle}
          >
            {`${props.history ? 'Historia' : 'Yhteenveto'}\ntoimintakyvystä`}
          </Text>
        </View>

        {/* 3. Space between title and text*/}
        <View style={{ flex: 0.05 }}></View>

        {/* 4. Texts, axis and buttonbars*/}
        <View style={[style.belowTitleContainer, { flex: 2.8 }]}>
          <ScrollViewWithIndicator>
            {/* 4.1 Top- and bottom text*/}
            <View
              style={[
                style.topTextContainer,
                { flex: 1, justifyContent: 'center' },
              ]}
            >
              <Text
                maxFontSizeMultiplier={1.5}
                minimumFontScale={1}
                style={
                  props.history ? style.historyTopTextStyle : style.topTextStyle
                }
              >
                {props.history ? historyText : text}
              </Text>
              <Text
                maxFontSizeMultiplier={1.2}
                minimumFontScale={1}
                style={style.bottomTextStyle}
              >
                {'Klikkaamalla otsikkoa saat lisätietoa ' +
                  'kyseisestä teemasta'}
              </Text>
            </View>

            {/* 4.2 Axis*/}
            <View style={[style.axisContainer, { flex: 0.4 }]}>
              <View style={style.axisNumbers}>
                <Text style={[style.numberSize, { paddingLeft: '2.5%' }]}>
                  0
                </Text>
                <Text style={style.numberSize}>5</Text>
                <Text style={[style.numberSize, { paddingRight: '2.5%' }]}>
                  10
                </Text>
              </View>
              <View style={style.axisLine}></View>
            </View>

            {/* 4.3 Buttonbars*/}
            <View style={{ flex: 2.4 }}>
              <QuestionnaireSummaryGraph
                infoCategoryData={Object.entries(props.questionnaireAnwsers)}
                openScreen={props.infoDataScreenOpenFunct}
                history={props.history}
              />
            </View>
          </ScrollViewWithIndicator>
        </View>
      </View>

      {/* 5. Space for progressbarbutton */}
      <View style={{ flex: 0.4 }}></View>
    </View>
  );
};

const style = StyleSheet.create({
  axisNumbers: {
    width: 0.77 * CommonStyles.screenWidth * SM.widthAdjuster,
    alignSelf: 'center',
    alignItems: 'baseline',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  numberSize: {
    fontSize: 13 * CommonStyles.commonFontRatio,
  },
  axisLine: {
    backgroundColor: 'black',
    height: '2%',
    width: 0.72 * CommonStyles.screenWidth * SM.widthAdjuster,
    alignSelf: 'center',
    marginTop: '1.5%',
  },
  axisContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  belowTitleContainer: {
    alignContent: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
  },
  titleTextStyle: {
    textAlign: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
    color: Colors.summaryCyanText,
  },
  topTextContainer: {
    width: 0.79 * CommonStyles.screenWidth * SM.widthAdjuster,
    alignSelf: 'center',
    paddingLeft: '2%',
    alignItems: 'baseline',
    paddingBottom: '2.5%',
  },
  topTextStyle: {
    fontSize: 12 * CommonStyles.commonFontRatio,
    lineHeight: 18 * CommonStyles.lineHeight,
    paddingBottom: '2%',
  },
  historyTopTextStyle: {
    fontSize: 13 * CommonStyles.commonFontRatio,
    lineHeight: 18 * CommonStyles.lineHeight,
  },
  bottomTextStyle: {
    fontSize: 14 * CommonStyles.commonFontRatio,
    color: Colors.summaryCyanSmallText,
    lineHeight: 18 * CommonStyles.lineHeight,
  },
});

export default QuestionnairePreviewContent;
