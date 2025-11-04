export type ShortWeekDay = 'SU' | 'MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA';

export interface Plan {
  title: string;
  /* Title of the plan topic, based on the question that
  the plan was selected from */

  questionId: number;
  /* Id of the question the plan is based on */

  surveyId: number;
  /* Id of the survey the question was from */

  startValue: number;
  /* Answer to the question at the time of initializing the plan */

  endValue?: number;
  /* Newest answer at the time of archiving the plan */

  changeIdentification: string[];
  /* what kind of changes should I achieve (user input) */

  changePlans: { practise: string; id: number }[];
  /* plan, how I practice, calendar events are made from these */

  changeSubject: string[];
  /* what kind of changes should I aim to recognize */

  practiceDays: ShortWeekDay[];
  /* shortened weekdays for practice days */

  trackingDate: string | undefined;
  /* date for the next tracking survey */

  notificationId: string | undefined;
  /* used to cancel changed, or erroneus notifications */
}

export interface Practice {
  practice: string;
  done: boolean;
  id: number;
}

export interface PracticeTopic {
  title: string;
  practices: Practice[];
}

export interface PracticeDay {
  date: string;
  practiceTopics: PracticeTopic[];
}

export interface NotificationWeekdayObject {
  numOfDay: number;
  planTitles: string[];
}
