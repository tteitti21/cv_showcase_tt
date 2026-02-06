import type { ShortWeekDay } from './Plan';
import type { TimeStamped } from './Util';

/* Survey recieved from server */
export interface Survey {
  active: boolean;
  /* Server only returns the active survey, if false
  the survey was not recieved */

  id: number;
  createdAt: string;
  updatedAt: string;
  questions: Question[];
  fetchedAt: string;
}

/* Induvidual question */
export interface Question extends TimeStamped {
  id: number;
  title: string;
  /* Theme / area of the question */

  question: string;
  /* Question that is showed to the user */

  questionPresentation: string;
  /* The text displayed when listing improvement topics */

  exampleWhatToChange?: Array<string>;
  /* Contains pre-defined development subjects for plans. */

  exampleHowToChange?: Array<string>;
  /* Contains pre-defined development subjects for plans. */

  exampleNoticeChange?: Array<string>;
  /* Contains pre-defined development subjects for plans. */
}

/* Question that is answered client side but not saved to server */
export interface QuestionWithAnswer extends Question {
  answer: number;
}

/* Type for sending answers to server */
export interface AnswersPostRequestBody {
  organizationId: number | null;
  suborganizationId: number | null;
  anonymousKey: string;
  type: 'seuranta' | 'kartoitus';
  answers: {
    answer: number;
    surveyId: number;
    questionId: number;
  }[];
}

export interface OldAnswer {
  id: number;
  answer: number;
  type: 'seuranta' | 'kartoitus';
  createdAt: string;
  surveyId: number;
}

export interface DetailedOldAnswer {
  id: number;
  answer: number;
  type: 'seuranta' | 'kartoitus';
  createdAt: string;
  surveyId: number;
  anonymousKey: string;
  organizationId: 1;
  organization: { name: string };
  suborganizationId: number;
  suborganization: { name: string };
}

/* Previous answer gotten from the server */
export interface SavedAnswer extends DetailedOldAnswer {
  questionId: number;
}

export interface OldAnswers {
  questionId: number;
  question: string;
  answers: OldAnswer[] | DetailedOldAnswer[];
  title: string;
}

/* Types for edit actions when modifying plans */
type ActionTarget =
  | 'practiceDays'
  | 'changeIdentification'
  | 'changePlans'
  | 'changeSubject'
  | 'trackingDate';

export interface editActionBase {
  title: ActionTarget;
  editIndex: number;
  value: string | ShortWeekDay[];
}

/* Interfaces for handling string and an array of weekdays are separated and exported as union */
export interface editActionWeekdays extends editActionBase {
  title: 'practiceDays';
  value: ShortWeekDay[];
}

export interface editActionString extends editActionBase {
  title: Exclude<ActionTarget, 'practiceDays'>;
  value: string;
}

export type editAction = editActionWeekdays | editActionString;

export interface deleteAction {
  title: ActionTarget;
  deleteIndex: number;
}

export interface deleteActionWithValue extends deleteAction {
  value: string;
}

export interface QuestionWithAnswer {
  answer: number;
  createdAt: string;
  id: number;
  question: string;
  questionPresentation: string;
  title: string;
  updatedAt: string;
}
