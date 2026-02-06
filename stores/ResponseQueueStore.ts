import { observable, action, makeObservable } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AnswersPostRequestBody, SavedAnswer } from '../types/Questionnaire';
import apiAgent from '../api/apiAgent';
import UserStore from './UserStore';

const REQUEST_QUEUE_KEY = 'RequestQueue';

class ResponseQueueStore {
  constructor() {
    makeObservable(this, {
      requestQueue: observable,
      storeRequest: action,
      fetchRequests: action,
      sendRequests: action,
      resetRequests: action,
    });
  }

  requestQueue: AnswersPostRequestBody[] = [];

  /** Adds most recent request to the queue and stores the queue back to memory. */
  async storeRequest(newRequest: AnswersPostRequestBody) {
    try {
      this.requestQueue.push(newRequest);
      await AsyncStorage.setItem(
        REQUEST_QUEUE_KEY,
        JSON.stringify(this.requestQueue)
      );
    } catch (error) {
      console.log(`Error storing requests to phone's memory: ${error}`);
    }
  }

  /** Fetches requests from the phone's memory */
  async fetchRequests() {
    try {
      const queueString: string | null =
        await AsyncStorage.getItem(REQUEST_QUEUE_KEY);
      this.requestQueue = queueString !== null ? JSON.parse(queueString) : [];
    } catch (error) {
      console.log(`Error getting requests from phone's memory: ${error}`);
    }
  }

  /** Sends each request in the queue, and then resets the queue in phone's memory. */
  async sendRequests() {
    await this.fetchRequests();

    if (this.requestQueue.length == 0) return;
    let serverResponses: SavedAnswer[] = [];
    try {
      for (const request of this.requestQueue) {
        let response = await apiAgent.Survey.postAnswers(
          UserStore.anonKey,
          request
        );
        if (response) serverResponses = serverResponses.concat(response);
      }
      if (serverResponses.length != 0) {
        return serverResponses;
      }
      return;
    } catch (error) {
      console.log(`Error sending the requests: ${error}`);
    }
  }
  /** Empties request queue in the phone's memory. */
  async resetRequests() {
    try {
      this.requestQueue = [];
      await AsyncStorage.setItem(
        REQUEST_QUEUE_KEY,
        JSON.stringify(this.requestQueue)
      );
    } catch (error) {
      console.log(`Error updating requests in the phone's memory: ${error}`);
    }
  }
}
export default new ResponseQueueStore();
