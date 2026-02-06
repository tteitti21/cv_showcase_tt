import { action, observable, makeObservable } from 'mobx';
import UserStore from './UserStore';
import type {
  Survey,
  QuestionWithAnswer,
  AnswersPostRequestBody,
  OldAnswers,
  SavedAnswer,
  DetailedOldAnswer,
} from '../types/Questionnaire';
//import apiAgent from '../api/apiAgent';
import ResponseQueueStore from './ResponseQueueStore';
import { makePersistable } from 'mobx-persist-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import data from './surveydata.json';

class QuestionnaireStore {
  constructor() {
    makeObservable(this, {
      savedData: observable,
      survey: observable,
      getSurveys: action,
      getSurveyAnswers: action,
      setSurveyAnswers: action,
      deleteUserData: action,
      updateStore: action,
      // Following props made observable and persistable after removing backend functionality
      savedDataAllAnswers: observable,
    });
    makePersistable(this, {
      name: 'questionnaireStore',
      properties: ['savedData', 'survey', 'savedDataAllAnswers'],
      storage: AsyncStorage,
    });
  }

  /* Users current history saved to device. Separate storage for all answers
   that is used in history-list. */
  savedData: OldAnswers[] = [];
  savedDataAllAnswers: OldAnswers[] = [];

  survey: Survey = {
    active: false,
    id: 0,
    createdAt: '',
    updatedAt: '',
    questions: [],
    fetchedAt: '',
  };

  async getSurveys() {
    //Don't fetch the survey if there is an active survey fetched less than an hour ago
    const now = new Date();
    if (
      this.survey.active &&
      now.getTime() - new Date(this.survey.fetchedAt).getTime() < 3600000
    ) {
      return;
    }
    try {
      // TODO, restore when backend is implemented
      //const data = await apiAgent.Survey.getSurveyData();
      if (!data || !data[0]?.active) throw new Error();
      this.survey = { ...data[0], fetchedAt: new Date().toISOString() };
    } catch (error) {
      this.deleteUserData();
      throw 'Kartoituksen lataus epäonnistui..';
    }
  }

  async getSurveyAnswers() {
    //Fetch survey answers only if they have not been fetched yet
    // TODO, restore when backend has been implemented
    /*if (this.savedData.length == 0) {
      const data = await apiAgent.Survey.getSurveyAnswers(UserStore.anonKey);
      if (!data) return;
    this.savedData = data;
    }*/
  }

  async getAllSurveyAnswers() {
    //Fetch all survey answers only if they have not been fetched yet
    // TODO, restore when backend has been implemented
    /*if (this.savedDataAllAnswers.length == 0) {
      const data = await apiAgent.Survey.getAllSurveyAnswers(UserStore.anonKey);
      if (!data || data.length == 0) throw new Error();
    this.savedDataAllAnswers = data;
    }*/
  }

  async setSurveyAnswers(
    answers: QuestionWithAnswer[],
    type: AnswersPostRequestBody['type'] = 'kartoitus',
    surveyId: number | undefined = undefined
  ) {
    const body: AnswersPostRequestBody = {
      anonymousKey: UserStore.anonKey as string,
      organizationId: UserStore.organizationId,
      suborganizationId: UserStore.suborganizationId,
      type: type,
      answers: [],
    };

    const local_data = answers.map((question) => ({
      answer: question.answer,
      surveyId: surveyId != undefined ? surveyId : this.survey.id,
      questionId: question.id,
      // TODO, Following is placeholder metadata that would otherwise come from backend ->
      anonymousKey: UserStore.anonKey,
      id: 1,
      organizationId: 1,
      suborganizationId: 1,
      type: 'kartoitus',
      createdAt: new Date().toISOString(),
      organization: {
        name: 'Test organization 1',
      },
      suborganization: {
        name: 'Test Suborganization 1',
      },
    }));

    body.answers = [...local_data];

    try {
      // TODO, restore when backend has been implemented
      //const savedAnswers = await apiAgent.Survey.postAnswers(UserStore.anonKey, body);
      //if (savedAnswers) await this.updateStore(savedAnswers)
      if (true) await this.updateStore([...local_data] as SavedAnswer[]);
    } catch (error) {
      await ResponseQueueStore.storeRequest(body);
    }
  }

  async updateStore(savedAnswers?: SavedAnswer[]) {
    /* Update saved answers and saved data all answers, after sending new answers to server. */
    if (!savedAnswers) return false;
    // TODO, restore when backend has been implemented
    //if (this.savedData.length == 0) this.savedData = await apiAgent.Survey.getSurveyAnswers(UserStore.anonKey) || [];
    else {
      savedAnswers.map((answer) => {
        /* Try update the question in the array, with new answer */
        const oldQuestion = this.savedData.find(
          (question) => question.questionId === answer.questionId
        );
        if (oldQuestion) {
          oldQuestion.answers = [...oldQuestion.answers, answer];
        } else {
          /* Create new object for the question if there wasn't already one */
          const question = this.survey.questions.find(
            (question) => question.id === answer.questionId
          );
          if (!question) return;
          this.savedData = [
            ...this.savedData,
            {
              questionId: answer.questionId,
              question: question.question,
              answers: [answer],
              title: question.title,
            },
          ];
        }

        const oldQuestionAll = this.savedDataAllAnswers.find(
          (question) => question.questionId === answer.questionId
        );
        if (oldQuestionAll) {
          oldQuestionAll.answers = [...oldQuestionAll.answers, answer];
        } else {
          const question = this.survey.questions.find(
            (question) => question.id === answer.questionId
          );
          if (!question) return;
          this.savedDataAllAnswers = [
            ...this.savedDataAllAnswers,
            {
              questionId: answer.questionId,
              question: question.question,
              answers: [answer],
              title: question.title,
            },
          ];
        }
      });

      /* Only keep 5 newest in savedData. */
      this.savedData.forEach(
        (question) =>
          (question.answers = question.answers.slice(
            Math.max(question.answers.length - 5, 0)
          ))
      );
    }
    return true;
  }

  /* Get last answer for each question */
  async getLastAnswers(): Promise<OldAnswers[]> {
    const lastAnswers: OldAnswers[] = [];
    if (this.savedData.length == 0) await this.getSurveyAnswers();
    this.savedData.forEach((questionWithAnswers) => {
      lastAnswers.push({
        ...questionWithAnswers,
        answers: [
          questionWithAnswers.answers.sort(
            (a, b) =>
              new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          )[questionWithAnswers.answers.length - 1] as DetailedOldAnswer,
        ],
      });
    });
    return lastAnswers;
  }

  /** Resets the devices survey after completion. */
  async deleteUserData() {
    this.survey = {
      active: false,
      id: 0,
      createdAt: '',
      updatedAt: '',
      questions: [],
      fetchedAt: '',
    };
    this.savedData = [];
  }
}

export default new QuestionnaireStore();
