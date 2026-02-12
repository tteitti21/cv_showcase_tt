import React, { useLayoutEffect } from 'react';
import { Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-root-toast';
import { observer } from 'mobx-react-lite';
import { LoadingOrScreen, LoadingModal } from '../../components/common';

import { Colors, CommonStyles } from '../../constants';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import { LogoCommon } from '../../components/common';
import ProgressBarButton from '../../components/Questionnaire/ProgressBarButton';
import PlanStore from '../../stores/planStore';
//import apiAgent from '../../api/apiAgent';
import { ScrollView } from 'react-native-gesture-handler';
import { toJS } from 'mobx';
import type { StackParamList } from '../../types/Navigation';
import type { StackNavigationProp } from '@react-navigation/stack';

function MainQuestionnaireScreen() {
  async function loadingFunction() {
    await Promise.all([
      QuestionnaireStore.getSurveyAnswers(),
      QuestionnaireStore.getSurveys(),
      PlanStore.initialize(),
    ]).catch((error) => {
      navigation.navigate('MainMenuScreen');
      Toast.show(`Kartoitustietojen haussa tapahtui virhe.`, {
        position: Toast.positions.CENTER,
      });
    });
  }

  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  // Adds an info button to header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'survey'} />,
    });
  }, [navigation]);

  return (
    <LoadingOrScreen startAsync={() => loadingFunction()} showError={false}>
      <View style={{ alignItems: 'center', flex: 1, flexDirection: 'column' }}>
        <View
          style={{ flex: PlanStore.plans.length !== 0 ? 0.28 : 0.35 }}
        ></View>
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          style={{
            fontSize: 26 * CommonStyles.commonFontRatio,
            textAlign: 'center',
            color: Colors.titleColor,
            width: '60%',
            flex: 0.17,
          }}
          numberOfLines={2}
        >
          Toimintakyvyn kartoitus
        </Text>
        <View
          style={{
            flex: PlanStore.plans.length !== 0 ? 0.65 : 0.55,
            justifyContent: 'center',
          }}
        >
          <View style={{ flex: 0.7, justifyContent: 'center' }}>
            <ProgressBarButton
              title={'Vastaa kyselyyn'}
              onPress={() => navigation.navigate('QuestionnaireAnwserScreen')}
            />
            <ProgressBarButton
              title={'Tarkista vastaukset'}
              onPress={() => navigation.navigate('QuestionnaireHistoryScreen')}
            />
          </View>
          {PlanStore.plans.length > 0 && (
            <View style={{ flex: 2.3, justifyContent: 'center' }}>
              <View
                style={{ flex: PlanStore.plans.length <= 1 ? 0.35 : 0.25 }}
              />
              <View style={{ flex: PlanStore.plans.length >= 2 ? 0.11 : 0.15 }}>
                <Text
                  maxFontSizeMultiplier={1.05}
                  minimumFontScale={1}
                  style={{
                    fontSize: 20 * CommonStyles.commonFontRatio,
                    color: Colors.titleColor,
                    alignSelf: 'center',
                  }}
                >
                  Seurantakartoitus
                </Text>
              </View>
              <View style={{ flex: 0.05 }}></View>
              <View style={{ flex: 0.85 }}>
                <ScrollView style={{ width: '112%' }}>
                  {PlanStore.plans.map((plan) => (
                    <ProgressBarButton
                      multiline={true}
                      key={plan.title}
                      title={`${plan.title}`}
                      onPress={async () => {
                        try {
                          // TODO, restore when backend has been implemented
                          //const question = await apiAgent.Survey.getQuestion(plan.questionId);
                          const question =
                            QuestionnaireStore.survey.questions.find(
                              (q) => q.id == plan.questionId
                            );
                          if (!question || !question.id) throw new Error();
                          const previousAnswerValue =
                            QuestionnaireStore.savedData
                              .find((q) => q.questionId == plan.questionId)
                              ?.answers.slice(-1)[0]?.answer;
                          navigation.navigate('SingleSurvey', {
                            previousAnswer: toJS(previousAnswerValue as number),
                            question: toJS(question),
                            plan: toJS(plan),
                          });
                        } catch (e) {
                          console.log(e);
                          Toast.show('Kysymyksen haku epäonnistui', {
                            position: Toast.positions.CENTER,
                          });
                        }
                      }}
                    />
                  ))}
                </ScrollView>
              </View>
            </View>
          )}
        </View>
      </View>
      <LoadingModal visible={false} />
    </LoadingOrScreen>
  );
}

export default observer(MainQuestionnaireScreen);
