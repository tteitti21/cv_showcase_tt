/* eslint-disable import/extensions */
/* eslint-disable import/no-unresolved */
import React, { useEffect, useState } from 'react';
import type { FC } from 'react';
import { StyleSheet, View, BackHandler, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LoadingOrScreen, LogoCommon } from '../../components/common';
import QuestionnaireSurveyContent from '../../components/Questionnaire/QuestionnaireSurveyContent';
import ProgressBar from '../../components/Questionnaire/ProgressBar';
import QuestionnairePreviewContent from '../../components/Questionnaire/QuestionnairePreviewContent';
import QuestionnairePlanContent from '../../components/Questionnaire/QuestionnairePlanContent';
import QuestionnairePreviewInfoContent from '../../components/Questionnaire/QuestionnairePreviewInfoContent';
import QuestionnaireSelectThreeToPlan from '../../components/Questionnaire/QuestionnaireSelectThreeToPlan';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import type {
  Question,
  QuestionWithAnswer,
  OldAnswers,
  OldAnswer,
} from '../../types/Questionnaire';
import type { Plan } from '../../types/Plan';
import QuestionnaireAnswerInfo from '../../components/Questionnaire/QuestionnaireAnswerInfo';
import QuestionnaireSummaryInfo from '../../components/Questionnaire/QuestionnaireSummaryInfo';
import QuestionnairePlanInfo from '../../components/Questionnaire/QuestionnairePlanInfo';
import QuestionnaireModal from '../../components/Questionnaire/QuestionnaireModal';
import planStore from '../../stores/planStore';
import { NavigationContext } from '../../navigation/NavigationContext';
import type { increment } from '../../types/Util';
import Toast from 'react-native-root-toast';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

/* content type determines the view shown to the user:
SurveyInfo - first view, shows instructions on how to fill the survey.
Survey - flipping through, and answering the questions in the survey.
SummaryInfo - after survey, instructions on how to read the summaries of the answers.
Summary - summary graph where the average answer for each theme of the survey is shown.
Info - looking at detailed answers for one theme, opened by a bar in summary graph.
PlanInfo - instructions on how to create the plans, opens after summary.
SelectThreeToPlan - Comes after PlanInfo, Here the user selects 1 - 3 development subjects.
Plan - Creating the 1-3 plans, does not change when modals to edit the plan are opened
  also contains the "closing" modals of the survey (reminder times and calendar event creation for next survey filling).
 */
type contentType =
  | 'SurveyInfo'
  | 'SummaryInfo'
  | 'PlanInfo'
  | 'Survey'
  | 'Preview'
  | 'Plan'
  | 'Info'
  | 'SelectThreeToPlan'
  | 'EndingModal';

const style = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 0,
    width: '85%',
  },
});

const QuestionnaireAnwserScreen: FC = () => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  /* type of content shown to user */
  const [contentType, setContentType] = useState<contentType>('SurveyInfo');

  /* modal to display the current reminder times (morning and evening) */
  const [practiceNotificationModal, setPracticeNotificationModal] =
    useState<boolean>(false);

  /* index of the plan that is currently being edited */
  const [currentPlanIndex, setCurrentPlanIndex] = useState<number>(0);

  /* index of the current question */
  const [currentQuestionNumber, setcurrentQuestionNumber] = useState<number>(0);

  /* previous answer of the currently shown question */
  const [previousAnswer, setpreviousAnswer] = useState<
    number | undefined | null
  >(undefined);

  /* array that stores an array of previous answers of the survey
  could not figure why only an array of answers would not do (15.7.2022) */
  const [LastQuestionnaireData, setLastQuestionnaireData] = useState<
    OldAnswers[]
  >([]);

  /* stores all copies of questions in the active survey, a question
  includes an answer: number */
  const [questionnaireAnwsers, setquestionnaireAnwsers] = useState<
    QuestionWithAnswer[]
  >([]);

  /* title of the topic opened for detailed view from summary graph,
  all the questions with answers around that topic, data used in summary graph */
  const [infoCategoryData, setInfoCategoryData] = useState<
    (string | QuestionWithAnswer[])[]
  >([]);
  /* title of the topic opened for detailed view from summary graph */
  const [infoCategoryDataName, setInfoCategoryDataName] = useState<string>('');

  /* titles of the plans (suoriutuminen, etc...) */
  const [planQuestions, setPlanQuestions] = useState<string[]>([]);

  /* array for the plans the user creates at the and of the survey */
  const [fullPlan, setFullPlan] = useState<Plan[]>([]);

  /* Ensures that old plans are only included on the first time entering selectThree-screen. */
  const [firstAsk, setFirstAsk] = useState<boolean>(false);

  /* Determines the back function for bottom- and phones own back buttons,
  depending on content type and question/plan indexes */
  const backFunctions: { [Property in contentType]: () => void } = {
    SurveyInfo: () => navigation.goBack(),
    Survey: () =>
      currentQuestionNumber == 0
        ? setContentType('SurveyInfo')
        : transitionHandler('decrease'),
    SummaryInfo: () => setContentType('Survey'),
    Preview: () => setContentType('SummaryInfo'),
    Info: () => setContentType('Preview'),
    PlanInfo: () => setContentType('Preview'),
    SelectThreeToPlan: () => setContentType('PlanInfo'),
    Plan: () =>
      currentPlanIndex == 0
        ? Alert.alert(
            'Huomio!',
            'Tekemiäsi muutoksia ei tallenneta jos poistut suunnitelman laadinnasta.\nJatketaanko?',
            [
              {
                text: 'Ei',
                onPress: () => {},
                style: 'cancel',
              },
              {
                text: 'Kyllä',
                onPress: () => setContentType('SelectThreeToPlan'),
                style: 'destructive',
              },
            ]
          )
        : planQuestionTransitionHandler('decrease'),
    EndingModal: () => null,
  };

  const navContext = React.useContext(NavigationContext);

  /* update back buttons when content type or question/plan indexes are changed */
  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        backFunctions[contentType]();
        return true;
      }
    );
    navContext?.setBack(() => backFunctions[contentType]);

    return () => {
      backHandler.remove();
      navContext?.setBack(null);
    };
  }, [contentType, currentQuestionNumber, currentPlanIndex]);

  /* Set warning for home button presses */
  React.useEffect(() => {
    navContext?.setHomeWarning(
      'Kartoitusvastaukset ja suunnitelma tallennetaan vasta sivun lopussa. Jos poistut nyt, edistystä ei tallenneta.'
    );
    return () => {
      navContext?.setHomeWarning(null);
    };
  }, []);

  // Function for the questionnaire navigation
  const transitionHandler = (type: increment) => {
    let tempLastQuestionnaireData: OldAnswers[] = [...LastQuestionnaireData];

    /* if there are no previous answers to the survey,
    just change question number based on type */
    if (!tempLastQuestionnaireData.length) {
      if (type === 'decrease' && currentQuestionNumber !== 0) {
        setcurrentQuestionNumber(currentQuestionNumber - 1);
        return;
      }
      if (
        type === 'increase' &&
        currentQuestionNumber + 1 < questionnaireAnwsers.length
      ) {
        setcurrentQuestionNumber(currentQuestionNumber + 1);
        return;
      }
    }

    /* if we have previous answers, upkeep the previous answer state with the
    question while navigating */
    if (type === 'decrease' && currentQuestionNumber !== 0) {
      if (tempLastQuestionnaireData.length > 0) {
        /* filtered data = previous answer to the question we are navigating to */
        const filteredData: OldAnswers[] = tempLastQuestionnaireData.filter(
          (answer: OldAnswers) =>
            answer.questionId ===
            questionnaireAnwsers[currentQuestionNumber - 1]?.id
        );
        /* if there were previous answers, set the last answer from the
        array to be the previous answer */
        if (filteredData[0]) {
          setpreviousAnswer(
            filteredData[0].answers[filteredData[0].answers.length - 1]?.answer
          );
        } else {
          setpreviousAnswer(null);
        }
      }
      setcurrentQuestionNumber(currentQuestionNumber - 1);
    } else if (
      type === 'increase' &&
      currentQuestionNumber + 1 < questionnaireAnwsers.length
    ) {
      /* same process as type decrease */
      let tempLastQuestionnaireData: OldAnswers[] = [...LastQuestionnaireData];
      if (tempLastQuestionnaireData.length > 0) {
        const filteredData: OldAnswers[] = tempLastQuestionnaireData.filter(
          (answer: OldAnswers) =>
            answer.questionId ===
            questionnaireAnwsers[currentQuestionNumber + 1]?.id
        );
        if (filteredData[0]) {
          setpreviousAnswer(
            filteredData[0].answers[filteredData[0].answers.length - 1]?.answer
          );
        } else {
          setpreviousAnswer(null);
        }
      }

      setcurrentQuestionNumber(currentQuestionNumber + 1);
    }
  };

  /* return a list of questions (string) sorted
  based on user answer, used to show topics in this order
  when selecting a topic to improve on */
  const getTopics = (): string[] => {
    const sortedAnswers = Object.values(questionnaireAnwsers).sort(
      (a, b) => a.answer - b.answer
    );
    let sortedTopics = sortedAnswers.map(
      (question) => question.questionPresentation
    );
    planQuestions.forEach((topic) => {
      /* If old plans are taken as a base, planQuestions will have the old plan topics.
      Removed any of these topics, and push in into first index (selected plans first in list) */
      if (sortedTopics.includes(topic)) {
        sortedTopics = sortedTopics.filter(
          (sortedTopic) => sortedTopic != topic
        );
      }
      sortedTopics.unshift(topic);
    });
    return sortedTopics;
  };

  /* Ask user if their old plans are used as a base. 
  Only ask if there is a previous plan.
  Don't offer the option if the plan is already created since it could end up
  deleted. */
  const askIfUsingOldPlans = () => {
    if (planStore.plans.length && !fullPlan.length) {
      Alert.alert(
        'Otetaanko vanha suunnitelmasi pohjaksi?',
        'Voit ottaa vanhan suunnitelmasi pohjaksi, tai aloittaa puhtaalta pöydältä.',
        [
          {
            text: 'Ei',
            style: 'destructive',
            onPress: () => {
              setPlanQuestions([]); // set empty in case the user navigated back and wants the selection empty
              setContentType('SelectThreeToPlan');
            },
          },
          {
            text: 'Kyllä',
            style: 'default',
            onPress: () => {
              setPlanQuestions(planStore.plans.map((plan) => plan.title));
              setFirstAsk(true);
              setContentType('SelectThreeToPlan');
            },
          },
        ]
      );
    } else {
      setContentType('SelectThreeToPlan');
    }
  };

  /* Function for exiting and saving data, after will 
    display the modal to show/set reminder and monitoring times
    Hides other views and progressbar.
    Short timeout makes transition more eyefriendly */
  const saveSurvey = async () => {
    try {
      await QuestionnaireStore.setSurveyAnswers(questionnaireAnwsers);
      setPracticeNotificationModal(true);
      setContentType('EndingModal');
    } catch (error) {
      Toast.show(`Vastausten tallennuksessa tapahtui virhe.`, {
        position: Toast.positions.CENTER,
      });
    }
  };

  /** set the 1-3 selected topics as plan questions, create plan
  templates from those topics, and set content to plan */
  const planTransitionHandler = (selectedTopics: string[]) => {
    createFullPlanTemplate(selectedTopics);
    setPlanQuestions(selectedTopics);
    setContentType('Plan');
  };

  /* create a empty plan object from every selected topic (1-3).
  If topics were selected before (planQuestions has values), they are old plan topics.
  If there are old plan topics, instead of empty plan, use the old one.
  Old plan needs to also be in the new selection (selectedTopics) */
  const createFullPlanTemplate = (selectedTopics: string[]) => {
    const plans: Plan[] = [];
    /* Create copy of selected topics.
    Selected topics are removed from this, if old plan was found and
    taken as a starting point, so that empty plans will only be done for topics
    that are new.
    Original array still used to update planQuestions later (should not modify) */
    let selectedTopicsCopy = [...selectedTopics];
    planQuestions.forEach((topic) => {
      if (selectedTopicsCopy.includes(topic) && firstAsk) {
        const oldPlan = planStore.plans.find((plan) => plan.title == topic);
        setFirstAsk(false);
        if (!oldPlan) return;
        plans.push(oldPlan);
        selectedTopicsCopy = selectedTopicsCopy.filter((t) => t != topic);
      }
    });
    selectedTopicsCopy.forEach((topic: string) => {
      const planTemplate = {
        changeSubject: [],
        changeIdentification: [],
        changePlans: [],
        practiceDays: [],
        title: topic,
        trackingDate: undefined,
        notificationId: undefined,
        startValue: questionnaireAnwsers.find(
          (q) => q.questionPresentation == topic
        )!.answer,
        questionId: questionnaireAnwsers.find(
          (q) => q.questionPresentation == topic
        )!.id,
        surveyId: QuestionnaireStore.survey.id,
      };
      plans.push(planTemplate);
    });
    setFullPlan([...plans]);
  };

  /* Check if a selected plan is empty and there is a previous version in archive,
  if so - ask user if they prefer to use the old one as a base. */
  React.useEffect(() => {
    /* Content type and index check */
    if (contentType != 'Plan') return;
    if (currentPlanIndex >= fullPlan.length) return;

    /* Check if current plan is empty */
    const cPlan = fullPlan[currentPlanIndex];
    if (!planStore.isPlanEmpty(cPlan as Plan)) return;

    /* Look for previous version of the plan, check that it is not empty */
    const oPlan = planStore.planArchive.find(
      (p) => p.questionId == cPlan?.questionId
    );
    if (!oPlan) return;
    if (planStore.isPlanEmpty(oPlan)) return;

    /* Ask if the old plan should be used */
    Alert.alert(
      'Kehityskohteesta löytyi aiempi versio.',
      `Otetaanko vanha suunnitelma pohjaksi?${oPlan.endValue && `\nAloitit suunnitelman arvolla ${oPlan.startValue} ja päädyit arvoon ${oPlan.endValue}`}.`,
      [
        {
          text: 'Ei',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Kyllä',
          onPress: () => {
            setFullPlan((fPlan) => {
              fPlan[currentPlanIndex] = oPlan;
              return [...fPlan];
            });
          },
          style: 'default',
        },
      ]
    );
  }, [currentPlanIndex, contentType]); // Also check for content type since currentPlanIndex 0 is set at the beginning

  /* open a detailed view of answers for a topic, opened from summary graph */
  const infoDataScreenOpenFunct = (
    categoryData: (string | QuestionWithAnswer[])[],
    topic: string
  ) => {
    setInfoCategoryData(categoryData);
    setInfoCategoryDataName(topic);
    setContentType('Info');
  };

  /* Navigation in the plan section */
  const planQuestionTransitionHandler = (inc: increment) => {
    switch (inc) {
      case 'decrease':
        setCurrentPlanIndex(currentPlanIndex - 1);
        break;
      case 'increase':
        setCurrentPlanIndex(currentPlanIndex + 1);
        break;
      default:
        null;
    }
  };

  /* called whenever something is changed in a plan */
  const changePlanHandler = (updatedPlans: Plan[]) => {
    setFullPlan([...updatedPlans]);
  };

  // Fetch questionnaire data and in addition the previous questionnaire data if there are any
  useEffect(() => {
    /* get all questions from active survey, copy them to
    questionnaireanswers with default answer of 5 */
    const surveyQuestions: Question[] = QuestionnaireStore.survey.questions;
    surveyQuestions.forEach((question: Question) => {
      let previousAnswer = 5;

      /* Update previous answer if one is found */
      const qPrevious = QuestionnaireStore.savedData.find(
        (q) => q.questionId == question.id
      );
      if (qPrevious) {
        if (qPrevious.answers.length > 0)
          previousAnswer = qPrevious.answers[qPrevious.answers.length - 1]
            ?.answer as number;
      }

      const questionWithAnswer: QuestionWithAnswer = {
        ...question,
        answer: previousAnswer,
      };
      setquestionnaireAnwsers((array) => [...array, questionWithAnswer]);
    });

    /* get old answers if there are any */
    if (QuestionnaireStore.savedData.length > 0) {
      /* filter all the answers that are from this survey */

      const previousAnswersForSurvey: OldAnswers[] =
        QuestionnaireStore.savedData.reduce(
          (accumulator: OldAnswers[], answerCategory: OldAnswers) => {
            return [
              {
                ...answerCategory,
                answers: answerCategory.answers
                  .filter((ans) => {
                    if (ans.surveyId == QuestionnaireStore.survey.id) {
                      return true;
                    } else {
                      // If the questions remains in the new survey, include it.
                      const match = QuestionnaireStore.survey.questions.find(
                        (question) =>
                          question.question === answerCategory.question
                      );
                      return !!match;
                    }
                  })
                  .map<OldAnswer>((currentAnswer) => ({
                    id: currentAnswer.id,
                    answer: currentAnswer.answer,
                    type: currentAnswer.type,
                    createdAt: currentAnswer.createdAt,
                    surveyId: currentAnswer.surveyId,
                  })),
              },
              ...accumulator,
            ];
          },
          []
        );

      setLastQuestionnaireData(previousAnswersForSurvey);

      const previousAnswersCopy = previousAnswersForSurvey.map(
        (answer: OldAnswers) => answer
      );
      const questionsCopy = surveyQuestions.map(
        (question: Question) => question
      );

      /* get the previous answers of the first question in the survey,
      set the last answer as previous answer */
      const firstQuestionsPreviousAnswers: OldAnswers[] =
        previousAnswersCopy.filter(
          (answer: OldAnswers) => answer.questionId === questionsCopy[0]?.id
        );

      if (firstQuestionsPreviousAnswers[0]) {
        setpreviousAnswer(
          firstQuestionsPreviousAnswers[0].answers[
            firstQuestionsPreviousAnswers[0].answers.length - 1
          ]?.answer as number
        );
      } else {
        setpreviousAnswer(null);
      }
    }
  }, []);

  /* Header logo */
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <LogoCommon
          icon={
            ['Plan', 'PlanInfo', 'SelectThreeToPlan'].includes(contentType)
              ? 'plan'
              : 'survey'
          }
        />
      ),
    });
  }, [contentType]);

  return (
    <LoadingOrScreen startAsync={() => null} showError={false}>
      {contentType === 'EndingModal' && (
        <QuestionnaireModal
          practiceNotificationModal={practiceNotificationModal}
          closeModal={
            practiceNotificationModal
              ? () => {
                  setPracticeNotificationModal(false);
                }
              : async () => {
                  await planStore.savePlans(fullPlan);
                  await planStore.createNotificationToFillEntireSurvey();
                  await planStore.createReminderNotifications();
                  await planStore.createTrackingNotifications();
                  setPracticeNotificationModal(false);
                  setContentType('SurveyInfo');
                  navigation.navigate('MainMenuScreen');
                }
          }
        />
      )}

      {contentType === 'SurveyInfo' && (
        <QuestionnaireAnswerInfo
          count={QuestionnaireStore.survey.questions.length}
        />
      )}
      {contentType === 'SummaryInfo' && <QuestionnaireSummaryInfo />}
      {contentType === 'PlanInfo' && <QuestionnairePlanInfo />}
      {contentType === 'Survey' &&
        QuestionnaireStore.survey.questions.length > 0 && (
          <QuestionnaireSurveyContent
            questionnaireAnswers={questionnaireAnwsers}
            currentQuestionNumber={currentQuestionNumber}
            previousAnswer={previousAnswer}
          />
        )}

      {contentType === 'Preview' && (
        <QuestionnairePreviewContent
          questionnaireAnwsers={questionnaireAnwsers}
          infoDataScreenOpenFunct={(
            val: (string | QuestionWithAnswer[])[],
            name: string
          ) => infoDataScreenOpenFunct(val, name)}
        />
      )}

      {contentType === 'SelectThreeToPlan' && (
        <QuestionnaireSelectThreeToPlan
          selectionDone={(val: string[]) => planTransitionHandler(val)}
          values={getTopics()}
          preSelected={planQuestions}
        />
      )}

      {contentType === 'Plan' && (
        <QuestionnairePlanContent
          fullPlan={fullPlan}
          currentPlanIndex={currentPlanIndex}
          planQuestions={planQuestions}
          changePlan={(val: Plan[]) => changePlanHandler(val)}
        />
      )}
      {contentType === 'Info' && (
        <QuestionnairePreviewInfoContent
          infoCategoryData={infoCategoryData as QuestionWithAnswer[][]}
          infoCategoryDataName={infoCategoryDataName}
        />
      )}
      <View style={style.bottomNav}>
        <ProgressBar
          pressNext={() => transitionHandler('increase')}
          contentType={contentType}
          pressPrevious={() => transitionHandler('decrease')}
          percentage={
            (currentQuestionNumber / (questionnaireAnwsers.length - 1)) * 100
          }
          planPercentage={(currentPlanIndex / (planQuestions.length - 1)) * 100}
          planCount={planQuestions.length}
          maxQuestions={questionnaireAnwsers.length}
          current={currentQuestionNumber}
          complete={saveSurvey}
          transition={(val: contentType) => {
            if (val == 'SelectThreeToPlan') {
              askIfUsingOldPlans();
              return;
            }
            setContentType(val);
          }}
          saveSurvey={() => saveSurvey()}
          planQuestionTransitionHandler={(val: increment) =>
            planQuestionTransitionHandler(val)
          }
        />
      </View>
    </LoadingOrScreen>
  );
};

export default QuestionnaireAnwserScreen;
