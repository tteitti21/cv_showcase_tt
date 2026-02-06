/* eslint-disable import/extensions */
/* eslint-disable import/no-unresolved */
import React from 'react';
import type { FC } from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import ProgressBarButton from './ProgressBarButton';

const styles = StyleSheet.create({
  outerBar: {
    width: '95%',
    alignSelf: 'center',
    borderWidth: 2,
    borderRadius: 10,
    position: 'relative',
  },
  innerBar: {
    display: 'flex',
    flex: 1,
    height: 20,
    width: '100%',
    borderRadius: 8,
  },
  ButtonLayout: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 40 * CommonStyles.scalableFontRatio,
    alignItems: 'center',
  },
  ButtonLayoutSurveyInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20 * CommonStyles.scalableFontRatio,
    padding: 5,
    alignItems: 'stretch',
  },
  ButtonLayoutPlanDefinition: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    marginBottom: 10 * CommonStyles.scalableFontRatio,
    padding: 5,
    alignItems: 'center',
  },
  ButtonLayoutSummaryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 25 * CommonStyles.scalableFontRatio,
    alignItems: 'center',
  },
  ButtonLayoutSummary: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom:
      5 *
      (CommonStyles.scalableFontRatio < 1
        ? Math.pow(CommonStyles.scalableFontRatio, 5)
        : CommonStyles.scalableFontRatio) *
      CommonStyles.heighToWidthRatio,
    alignItems: 'center',
  },
  ButtonLayoutPlanInfo: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    marginBottom: 20 * CommonStyles.scalableFontRatio,
    alignItems: 'center',
  },
  ButtonLayoutSurveyAnswerArea: {
    justifyContent: 'space-around',
    marginBottom: -15 * CommonStyles.scalableFontRatio,
  },
  ButtonStyle: {
    borderRadius: 10,
    padding: 10,
    width: 150,
    alignItems: 'center',
  },
  fontStyle: {
    color: 'white',
    fontSize: 16 * CommonStyles.scalableFontRatio,
    fontWeight: 'bold',
  },
  circleBase: {
    aspectRatio: 1,
    borderColor: Colors.purpleText,
  },
  circleContainer: {
    marginBottom: 30 * CommonStyles.scalableFontRatio,
    alignSelf: 'center',
  },
});

const ProgressBar: FC<any> = ({
  pressNext,
  pressPrevious,
  maxQuestions,
  current,
  contentType,
  transition,
  saveSurvey,
  planPercentage,
  planCount,
  planQuestionTransitionHandler,
}) => {
  const limitedQuestions = maxQuestions < 16 ? 16 : maxQuestions;
  const progressBarWidth = 225 * CommonStyles.scalableFontRatio;
  const circleCombinedWidth = progressBarWidth * 0.85;
  const marginCombinedWidth = progressBarWidth * 0.15;
  const circleWidth = Math.floor(circleCombinedWidth / limitedQuestions);
  const circleBorderRadius = circleWidth / 2;
  const marginH = marginCombinedWidth / 2 / limitedQuestions;

  return (
    <>
      {contentType === 'Survey' && (
        <View style={styles.ButtonLayoutSurveyAnswerArea}>
          <View style={styles.circleContainer}>
            {
              <View style={{ flexDirection: 'row' }}>
                {Array.from({ length: maxQuestions }).map((element, index) => (
                  <View
                    key={index}
                    style={[
                      styles.circleBase,
                      {
                        width: circleWidth,
                        marginHorizontal: marginH,
                        borderRadius: circleBorderRadius,
                        borderWidth: current >= index ? 0 : 1,
                        backgroundColor:
                          current >= index ? Colors.purpleText : undefined,
                      },
                    ]}
                  />
                ))}
              </View>
            }
          </View>

          <View
            style={{
              ...styles.ButtonLayout,
            }}
          >
            {current === 0 ? (
              <ProgressBarButton
                onPress={() => transition('SurveyInfo')}
                title="Takaisin"
                direction="row"
              />
            ) : (
              <ProgressBarButton
                onPress={pressPrevious}
                title="Edellinen"
                direction="row"
              />
            )}
            {maxQuestions - 1 !== current ? (
              <ProgressBarButton
                onPress={pressNext}
                title="Seuraava"
                direction="row"
              />
            ) : (
              <ProgressBarButton
                onPress={() => transition('SummaryInfo')}
                title="Yhteenvetoon"
                direction="row"
              />
            )}
          </View>
        </View>
      )}
      {contentType === 'Preview' && (
        <View>
          <View
            style={{
              ...styles.ButtonLayoutSummary,
            }}
          >
            <ProgressBarButton
              onPress={() => transition('PlanInfo')}
              title="Suunnitelmaan"
            />
          </View>
        </View>
      )}
      {contentType === 'Plan' && (
        <View>
          <View
            style={{
              ...styles.ButtonLayoutPlanDefinition,
            }}
          >
            {planPercentage !== 100 && planCount !== 1 ? (
              <ProgressBarButton
                onPress={() => planQuestionTransitionHandler('increase')}
                title="Seuraava"
              />
            ) : (
              <ProgressBarButton onPress={() => saveSurvey()} title="Valmis" />
            )}
          </View>
        </View>
      )}
      {contentType === 'PlanInfo' && (
        <View>
          <View
            style={{
              ...styles.ButtonLayoutPlanInfo,
            }}
          >
            <ProgressBarButton
              onPress={() => transition('SelectThreeToPlan')}
              title="Suunnitelmaan"
            />
          </View>
        </View>
      )}
      {contentType === 'Info' && (
        <View>
          <View
            style={{
              ...styles.ButtonLayout,
            }}
          ></View>
        </View>
      )}
      {contentType === 'SurveyInfo' && (
        <View>
          <View
            style={{
              ...styles.ButtonLayoutSurveyInfo,
            }}
          >
            <ProgressBarButton
              onPress={() => transition('Survey')}
              title="Kartoitukseen"
            />
          </View>
        </View>
      )}
      {contentType === 'SummaryInfo' && (
        <View>
          <View
            style={{
              ...styles.ButtonLayoutSummaryInfo,
            }}
          >
            <ProgressBarButton
              onPress={() => transition('Survey')}
              title="Kartoitukseen"
              direction="row"
            />
            <ProgressBarButton
              onPress={() => transition('Preview')}
              title="Yhteenvetoon"
              direction="row"
            />
          </View>
        </View>
      )}
    </>
  );
};

export default ProgressBar;
