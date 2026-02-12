import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import type { QuestionWithAnswer } from '../../types/Questionnaire';
import QuestionnaireHistoryList from './QuestionnaireHistoryList';
import ProgressBarButton from './ProgressBarButton';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import Toast from 'react-native-root-toast';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

type contentType = 'Loading' | 'Summary' | 'SingleHistory' | 'TotalHistory';

interface props {
  infoCategoryData: QuestionWithAnswer[][];
  infoCategoryDataName?: string;
  history?: boolean;
  contentType?: contentType;
  setContentType?: React.Dispatch<React.SetStateAction<contentType>>;
}

const QuestionnairePreviewInfoContent = (props: props) => {
  return (
    <>
      {props.infoCategoryData && props.infoCategoryData.length != 0 ? (
        <View style={style.mainContent}>
          <View style={{ flex: 0.1 }}></View>
          <View style={{ flex: 0.9 }}>
            <ScrollViewWithIndicator style={style.scrollView}>
              <>
                {props.contentType !== 'TotalHistory' &&
                  props.infoCategoryData && (
                    <>
                      <Text
                        maxFontSizeMultiplier={1.1}
                        minimumFontScale={1}
                        style={style.titleStyle}
                      >
                        {props.infoCategoryDataName}
                      </Text>
                      {props.history ? (
                        <Text
                          maxFontSizeMultiplier={1.2}
                          minimumFontScale={1}
                          style={style.previousTitle}
                        >
                          {`Viimeisimmät`}
                        </Text>
                      ) : null}
                      {/* 
                      <QuestionnaireSingleGraphs
                        infoCategoryData={props.infoCategoryData}
                      />
                      */}
                      <Text style={[style.previousTitle, style.noGraphs]}>
                        {'Graafeja ei ole vielä saatavilla'}
                      </Text>
                    </>
                  )}
                {props.contentType === 'TotalHistory' && (
                  <>
                    <Text
                      maxFontSizeMultiplier={1.1}
                      minimumFontScale={1}
                      style={style.titleStyle}
                    >
                      {'Kaikki vastaukset'}
                    </Text>
                    {props.infoCategoryData[1]?.map(
                      (element: QuestionWithAnswer, index: number) => (
                        <View style={{ borderBottomWidth: 1 }} key={index}>
                          <QuestionnaireHistoryList
                            infoCategoryData={element}
                          />
                        </View>
                      )
                    )}
                  </>
                )}
                {props.history && (
                  <View
                    style={{
                      alignSelf: 'center',
                      top: -20 * CommonStyles.scalableFontRatio,
                    }}
                  >
                    <ProgressBarButton
                      onPress={async () => {
                        try {
                          await QuestionnaireStore.getAllSurveyAnswers();
                          props.setContentType
                            ? props.setContentType('TotalHistory')
                            : null;
                        } catch (e) {
                          Toast.show('Vastausten haku epäonnistui', {
                            position: Toast.positions.CENTER,
                          });
                        }
                      }}
                      title={'Kaikki vastaukset'}
                    />
                  </View>
                )}
              </>
            </ScrollViewWithIndicator>
          </View>
        </View>
      ) : (
        <View style={{ flex: 1, flexDirection: 'column' }}>
          <View style={{ flex: 0.9 }}></View>
          <View style={{ flex: 0.2 }}>
            <Text style={style.noAnswers}>Vastausten haku epäonnistui</Text>
          </View>
          <View style={{ flex: 1.1 }}></View>
        </View>
      )}
    </>
  );
};
const style = StyleSheet.create({
  mainContent: {
    flex: 1,
    flexDirection: 'column',
  },
  scrollView: {
    alignContent: 'center',
  },
  titleStyle: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 24 * Number(CommonStyles.scalableFontRatio),
    width: '85%',
    marginBottom: '5%',
    color: Colors.blue,
  },
  previousTitle: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 18 * Number(CommonStyles.scalableFontRatio),
    width: '85%',
    marginBottom: '5%',
    color: Colors.blue,
  },
  noAnswers: {
    fontSize: 20 * CommonStyles.commonFontRatio,
    color: Colors.planText,
    textAlign: 'center',
  },
  noGraphs: {
    color: Colors.red,
    marginBottom: '20%',
    marginTop: '20%',
    borderColor: 'gray',
    borderWidth: 1,
    height: 140 * CommonStyles.scalableFontRatio,
    textAlignVertical: 'center',
  },
});

export default QuestionnairePreviewInfoContent;
