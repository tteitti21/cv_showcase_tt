import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import QuestionAnwserArea from '../Questionnaire/QuestionAnwserArea';
import { Colors, CommonStyles } from '../../constants';
import type { Plan } from '../../types/Plan';
import type { QuestionWithAnswer } from '../../types/Questionnaire';
import { BaseModal, ButtonWithIcon, LoadingModal } from '../common';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import PlanNewAnswerBottom from './PlanNewAnswerBottom';
import planStore from '../../stores/planStore';
import apiAgent from '../../api/apiAgent';
import Toast from 'react-native-root-toast';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    marginVertical: 14 * CommonStyles.commonFontRatio,
    fontSize: 14.65 * CommonStyles.commonFontRatio,
    marginTop: -2 * CommonStyles.scalableFontRatio,
    textAlign: 'center',
  },
});

interface props {
  plan: Plan;

  /* Function to call after plan has been deleted, or if the fetching of
  question. */
  afterDelete: () => void;
}

const PlanDeleting = ({ plan, afterDelete }: props) => {
  const [question, setQuestion] = React.useState<QuestionWithAnswer>();
  const [info, setInfo] = React.useState<boolean>(true);
  const [previousAnswer, setPreviousAnswer] = React.useState<number>(10);

  /** Get previous answer value of the topic if found. */
  const getPreviousAnswer = async () => {
    try {
      const answers = await QuestionnaireStore.getLastAnswers();
      const filtered = answers.filter((answer) => plan.questionId == answer.questionId);
      const fetchedPreviousAnswer = filtered[0]?.answers?.[0]?.answer;

      if (fetchedPreviousAnswer !== undefined) {
        setPreviousAnswer(fetchedPreviousAnswer);
        return fetchedPreviousAnswer;
      }
      return 5;
    } catch (error) {
      return 5;
    }
  };

  /* Get question for the plan. */
  const getQuestion = async () => {
    try {
      const questionFromAPI = QuestionnaireStore.survey.questions.find(
        (q) => q.id == plan.questionId
      );
      // TODO, restore once backend has been implemented
      //const questionFromAPI = await apiAgent.Survey.getQuestion(plan.questionId);
      if (!questionFromAPI) throw new Error();
      const previous = await getPreviousAnswer();
      setQuestion({ ...questionFromAPI, answer: previous });
    } catch (error) {
      console.log(error);
      Toast.show('Kysymyksen haku epäonnistui', {
        position: Toast.positions.CENTER,
      });
      afterDelete();
    }
  };

  React.useEffect(() => {
    getQuestion();
  }, []);

  return (
    <>
      <View style={styles.container}>
        {question && !info ? (
          <>
            <QuestionAnwserArea
              previousAnswer={previousAnswer}
              question={question}
            />
            <PlanNewAnswerBottom
              changeIdenticators={plan.changeSubject}
              onPress={() =>
                Alert.alert('Vahvistus', 'Haluatko tallentaa uuden arvon?', [
                  {
                    text: 'Ei',
                    style: 'cancel',
                    onPress: () => {},
                  },
                  {
                    text: 'Kyllä',
                    style: 'default',
                    onPress: async () => {
                      try {
                        await QuestionnaireStore.setSurveyAnswers(
                          [question],
                          'seuranta',
                          plan.surveyId
                        );
                        await planStore.deletePlan(plan);
                        await planStore.createReminderNotifications();
                        await planStore.createTrackingNotifications();
                        afterDelete();
                      } catch (error) {
                        Toast.show(`Vastauksen tallennus epäonnistui.`, {
                          position: Toast.positions.CENTER,
                        });
                      }
                    },
                  },
                ])
              }
            />
          </>
        ) : (
          <LoadingModal visible={!info} />
        )}
      </View>
      <BaseModal
        title="Kehityskohteen poistaminen"
        isModalVisible={info}
        position={
          -10 *
          CommonStyles.scalableFontRatio *
          Math.pow(CommonStyles.heighToWidthRatio, 2)
        }
        closeModal={() => setInfo(false)}
      >
        <Text style={styles.text}>
          Ennen poistoa, määritä kehityskohteen nykytila.
        </Text>
        <ButtonWithIcon
          color={Colors.purpleDark}
          title="OK"
          onPress={() => setInfo(false)}
        />
      </BaseModal>
    </>
  );
};

export default PlanDeleting;
