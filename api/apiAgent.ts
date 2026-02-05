/* eslint-disable no-throw-literal */ //
import axios from 'axios';
import { isEmpty } from 'lodash';
import NetInfo from '@react-native-community/netinfo';
import type {
  AnswersPostRequestBody,
  OldAnswers,
  Question,
  SavedAnswer,
  Survey as SurveyType,
} from '../types/Questionnaire';
import type { DatabankCard } from '../types/DataBank';
import type {
  OrganizationData,
  UserData,
  OrganizationType,
} from '../types/User';

const EXPO_PUBLIC_ANON_ROOT = process.env.EXPO_PUBLIC_ANON_ROOT;

async function handleErrors(err: any) {
  await NetInfo.fetch().then((state) => {
    if (state.isConnected) {
      console.log(err);
      if (isEmpty(err)) {
        console.debug(
          'Error is an empty object; request url may have been blank.'
        );
        throw 'Error is an empty object; request url may have been blank.';
      } else if (err.toJSON().message.startsWith('timeout of')) {
        console.debug(err.toJSON().message);
        throw 'Palvelimeen ei saatu yhteyttä.';
      } else if (err.response.request.status === 400) {
        console.log(
          'ERROR: Request failed with status code',
          err.response.request.status,
          err.response.request._url,
          err.response.request._method
        );
        console.log(err.response.data);
        if (err.response.data.error === 'This anonymous user already exists') {
          throw err.response.data;
        } else {
          throw 'Organisaatiota ei löydy';
        }
      } else {
        console.log(
          'ERROR: Request failed with status code',
          err.response.request.status,
          err.response.request._url,
          err.response.request._method
        );
        console.log(err.response.data);
        throw err.response.data;
      }
    } else {
      throw 'Ei Internetyhteyttä';
    }
  });
}

axios.defaults.timeout = 2500;
axios.defaults.headers['Accept-Language'] = 'fi';

const requests = {
  get: <R>(url: string) =>
    axios
      .get<R>(EXPO_PUBLIC_ANON_ROOT + url)
      .then((response) => response.data)
      .catch(handleErrors),

  delete: <R>(url: string) =>
    axios
      .delete<R>(EXPO_PUBLIC_ANON_ROOT + url)
      .then((response) => response.data)
      .catch(handleErrors),

  surveyPost: <T, R>(url: string, data: T) =>
    axios
      .post<R>(EXPO_PUBLIC_ANON_ROOT + url, data, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .then((response) => response.data)
      .catch(handleErrors),

  put: <T, R>(url: string, data: T) =>
    axios
      .put<R>(EXPO_PUBLIC_ANON_ROOT + url, data)
      .then((response) => response.data)
      .catch(handleErrors),
};

type PromiseWithError<T> = Promise<T | void>;

const Survey = {
  getSurveyData: () => requests.get<SurveyType[]>('surveys/?status=active'),
  /** Gets latest 5 answers of the user */
  getSurveyAnswers: (id: string | null): PromiseWithError<OldAnswers[]> =>
    requests.get<OldAnswers[]>(`anonymousUsers/${id}/answers`),
  /** Gets all answers of the user */
  getAllSurveyAnswers: (id: string | null): PromiseWithError<OldAnswers[]> =>
    requests.get<OldAnswers[]>(`anonymousUsers/${id}/answers?all=true`),
  postAnswers: (
    id: string | null,
    data: AnswersPostRequestBody
  ): PromiseWithError<SavedAnswer[]> =>
    requests.surveyPost<AnswersPostRequestBody, SavedAnswer[]>(
      `anonymousUsers/${id}/answers`,
      data
    ),
  getQuestion: (id: number): PromiseWithError<Question> =>
    requests.get<Question>(`questions/${id}`),
};

const Organization = {
  registerToOrganization: (
    data: OrganizationType
  ): PromiseWithError<UserData> =>
    requests.surveyPost<OrganizationType, UserData>('anonymousUsers', data),
  changeOrganization: (data: OrganizationType): PromiseWithError<UserData> =>
    requests.put<OrganizationType, UserData>(`anonymousUsers`, data),
  getSingleOrganizationNames: (
    code: string | null
  ): PromiseWithError<OrganizationData> =>
    requests.get<OrganizationData>(`anonymousUsers/enrollment/${code}`),
};

const AnonUser = {
  getUserData: (id: string | null): PromiseWithError<UserData> =>
    requests.get<UserData>(`anonymousUsers/${id}`),
  putLastActive: (id: string | null): PromiseWithError<UserData> =>
    requests.put<{ anonymousKey: string | null }, UserData>(
      `anonymousUsers/${id}/lastActive`,
      { anonymousKey: id }
    ),
  deleteUserData: (id: string | null): PromiseWithError<{ success: string }> =>
    requests.delete<{ success: string } | void>(`anonymousUsers/${id}`),
};

const DatabankCards = {
  getDatabankCards: (): PromiseWithError<DatabankCard[]> =>
    requests.get<DatabankCard[]>(`databank/`),
};

export default {
  Survey,
  Organization,
  AnonUser,
  DatabankCards,
};
