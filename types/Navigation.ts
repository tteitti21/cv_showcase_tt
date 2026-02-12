import type { SetStateAction } from 'react';
import type { quiz } from '../stores/quizStore';
import type { Plan } from './Plan';
import type { Question } from './Questionnaire';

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

export type NavigationContextType = {
  back: (() => void) | null;
  setBack: React.Dispatch<SetStateAction<(() => void) | null>>;
  homeWarning: string | null;
  canGoBack: boolean;
  atHome: boolean;
  firstOpen: boolean;
  setHomeWarning: React.Dispatch<SetStateAction<string | null>>;
  setCanGoBack: React.Dispatch<SetStateAction<boolean>>;
  setAtHome: React.Dispatch<SetStateAction<boolean>>;
  setFirstOpen: React.Dispatch<SetStateAction<boolean>>;
} | null;
