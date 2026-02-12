import React from 'react';
import { StyleSheet, View } from 'react-native';
import QuestionnaireSelectThreeToPlan from '../../components/Questionnaire/QuestionnaireSelectThreeToPlan';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import type { Plan } from '../../types/Plan';
import type { Question } from '../../types/Questionnaire';
import planStore from '../../stores/planStore';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-root-toast';
import { LoadingModal } from '../../components/common';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const PlanTopicScreen = () => {
  /* all topics showed in list, comes from survey questions */
  const [topics, setTopics] = React.useState<string[]>([]);

  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  /* Load survey if not present, set topics from it (questionPresentation) 
  If errors happen, redirect back to last page */
  const loadTopics = async () => {
    try {
      /* Load survey (current questions) and last answers for each question */
      if (QuestionnaireStore.survey.questions.length == 0) {
        await QuestionnaireStore.getSurveys();
      }
      const previousAnswers = await QuestionnaireStore.getLastAnswers();

      /* Topic list, holding question ids and previous answers when handling */
      let topicList = QuestionnaireStore.survey.questions.map((q) => {
        let lastAnswer: number;
        try {
          lastAnswer =
            (previousAnswers.find(
              (questionWithAnswers) => questionWithAnswers.questionId == q.id
            )?.answers?.[0]?.answer as number) || 5;
        } catch (e) {
          lastAnswer = 5;
        }
        return {
          questionPresentation: q.questionPresentation,
          id: q.id,
          answer: lastAnswer,
        };
      });

      /* Keep track of included ids, used instead of mapping new arrays for each plan */
      const topicListIds = topicList.map((topic) => topic.id);

      /* Add questions from current plan if not included in current survey */
      planStore.plans.forEach((p) => {
        if (!topicListIds.includes(p.questionId)) {
          let lastAnswer: number;
          try {
            lastAnswer =
              (previousAnswers.find(
                (questionWithAnswers) =>
                  questionWithAnswers.questionId == p.questionId
              )?.answers?.[0]?.answer as number) || 5;
          } catch (e) {
            lastAnswer = 5;
          }
          topicList.push({
            questionPresentation: p.title,
            id: p.questionId,
            answer: lastAnswer,
          });
        }
      });

      const currentPlanQuestionIds = planStore.plans.map((p) => p.questionId);
      /* Sort based on previous answers, current plan topics always on top */
      topicList.sort((a, b) => a.answer - b.answer);
      for (let id of currentPlanQuestionIds) {
        let topic = topicList.find((t) => t.id == id);
        if (topic) {
          topicList = topicList.filter((t) => t != topic);
          topicList.unshift(topic);
        }
      }
      setTopics(topicList.map((t) => t.questionPresentation));
    } catch (e) {
      Toast.show('Kehityskohteiden lataus epäonnistui.');
      navigation.reset({
        index: 1,
        routes: [{ name: 'MainMenuScreen' }, { name: 'PlanMainScreen' }],
      });
    }
  };
  React.useEffect(() => {
    loadTopics();
  }, []);

  /* Called with selected topics, set the new plan based on those, old plans stay unchanged,
  if their topic was selected again */
  const updatePlans = async (selectedTopics: string[]) => {
    /* Start with old plans that are also in new selection */
    const newPlans: Plan[] = planStore.plans.filter((plan) =>
      selectedTopics.includes(plan.title)
    );
    const lastAnswers = await QuestionnaireStore.getLastAnswers();

    /* Loop through selected topics and make an empty plan for each one not in the new plans
    already */

    selectedTopics.forEach((top) => {
      /* If topic already in plans, skip making a new plan of it */
      if (planStore.plans.map((plan) => plan.title).includes(top)) return;

      /* Find question and starting value (previous answer to the question) */
      let questionForTopic = QuestionnaireStore.survey.questions.find(
        (q) => q.questionPresentation == top
      ) as Question;
      let startValue: number;
      try {
        startValue =
          (lastAnswers.find((q) => q.questionId == questionForTopic.id)
            ?.answers?.[0]?.answer as number) || 5;
      } catch (e) {
        startValue = 5;
      }

      /* Add new empty plan based on the question */
      newPlans.push({
        title: questionForTopic.questionPresentation,
        questionId: questionForTopic.id,
        startValue: startValue,
        changeIdentification: [],
        changePlans: [],
        changeSubject: [],
        practiceDays: [],
        trackingDate: undefined,
        notificationId: undefined,
        surveyId: QuestionnaireStore.survey.id,
      });
    });

    /* Save plans and reset back to plan main, reset to ensure new plans are loaded */
    await planStore.savePlans(newPlans, true);
    navigation.reset({
      index: 1,
      routes: [{ name: 'MainMenuScreen' }, { name: 'PlanMainScreen' }],
    });
  };

  return (
    <View style={styles.container}>
      {topics.length > 0 && (
        <QuestionnaireSelectThreeToPlan
          values={topics}
          selectionDone={(topics: string[]) => {
            /* set topics to empty array to show loading modal, when
        saving new plans */
            setTopics([]);
            updatePlans(topics);
          }}
          lockPreselected
          preSelected={planStore.plans.map((plan) => plan.title)}
        />
      )}
      {topics.length == 0 && <LoadingModal visible />}
    </View>
  );
};

export default PlanTopicScreen;
