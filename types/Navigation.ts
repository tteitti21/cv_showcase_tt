import { quiz } from '../stores/quizStore';
import { Plan } from './Plan';
import { Question } from './Questionnaire';

export type StackParamList = {
  AppInfo: {
    /* Function to call when exiting the screen */
    exit?: boolean;

    /* Affects the privacy policy, first show requests to accept it, not first
    show only displays it */
    firstShow: boolean;
  };
  KeyCreationScreen: undefined;
  EnrollScreen: undefined;
  MainMenuScreen: undefined;
  DatabankMainScreen: undefined;
  DatabankSingleScreen: {
    category: string;
  };
  ProfileScreen: undefined;
  PlanMainScreen: undefined;
  PlanSingleScreen: {
    plan: Plan;
    index: number;
  };
  PlanTopicScreen: undefined;
  MainQuestionnaireScreen: undefined;
  QuestionnaireAnwserScreen: undefined;
  QuestionnaireHistoryScreen: undefined;
  SingleSurvey: {
    question: Question;
    previousAnswer: number;
    plan: Plan;
  };
  QuizMainScreen: undefined;
  QuizSingleScreen: {
    quiz: quiz;
  };
  QuizReviewScreen: {
    quiz: quiz;
  };
  CalendarWeekScreen: undefined;
};
