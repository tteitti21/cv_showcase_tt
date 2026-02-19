import { observable, action, makeObservable } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { DatabankCard } from '../types/DataBank';
import type { Databank } from '../types/DataBank';
import mockData from './databankdata.json';

class DatabankCardStore {
  constructor() {
    makeObservable(this, {
      databank: observable,
      everydayLifeCards: observable,
      financeCards: observable,
      healthCards: observable,
      mentalHealthCards: observable,
      performanceCards: observable,
      socialLifeCards: observable,
      getDatabankCards: action,
      getDatabankPhoneMemory: action,
      setDatabankCards: action,
      populateDatabankTopics: action,
    });
  }

  DATABANK_KEY = 'DatabankCards';

  databank: Databank = {
    fetchedAt: '',
    cards: [],
  };

  everydayLifeCards: DatabankCard[] = [];
  financeCards: DatabankCard[] = [];
  healthCards: DatabankCard[] = [];
  mentalHealthCards: DatabankCard[] = [];
  performanceCards: DatabankCard[] = [];
  socialLifeCards: DatabankCard[] = [];

  // Fetches databank cards from the DB if they have not been fetched less than an hour ago (1 hour = 3600000 milliseconds)
  // If no databank cards are received from the DB, gets cards from phone's memory
  async getDatabankCards() {
    await this.getDatabankPhoneMemory();
    const now = new Date();
    if (
      this.databank.fetchedAt &&
      now.getTime() - new Date(this.databank.fetchedAt).getTime() < 3600000
    ) {
      this.populateDatabankTopics();
      return;
    }
    let data: DatabankCard[] = [];
    try {
      const result: DatabankCard[] = mockData as unknown as DatabankCard[];
      //const result = await apiAgent.DatabankCards.getDatabankCards();
      if (!result) throw new Error();
      data = result;
    } catch (error) {
      console.log(`Unable to fetch databank card data: ${error}`);
    }
    if (data.length > 0) {
      this.databank = { cards: data, fetchedAt: new Date().toISOString() };
      this.populateDatabankTopics();
      await this.setDatabankCards();
    }
    if (this.databank.cards.length === 0) {
      throw new Error('No databank cards found');
    }
  }

  async getDatabankPhoneMemory() {
    try {
      const databankString: string | null = await AsyncStorage.getItem(
        this.DATABANK_KEY
      );
      this.databank =
        databankString !== null
          ? JSON.parse(databankString)
          : { cards: [], fetchedAt: '' };
    } catch (error) {
      console.log(`Error getting databank cards from phone memory: ${error}`);
    }
  }

  // Used to sort the topic arrays by the number of the card
  compareFunction(card1: DatabankCard, card2: DatabankCard) {
    return card1.number - card2.number;
  }

  populateDatabankTopics() {
    this.everydayLifeCards = [];
    this.financeCards = [];
    this.healthCards = [];
    this.mentalHealthCards = [];
    this.performanceCards = [];
    this.socialLifeCards = [];
    this.databank.cards.map((card) => {
      const newCardObj = {
        title: card.title,
        text: card.text,
        number: card.number,
        id: card.id,
      };
      switch (card.topic) {
        case 'CONTROL_OF_EVERYDAY_LIFE':
          this.everydayLifeCards = [...this.everydayLifeCards, newCardObj];
          break;
        case 'FINANCE':
          this.financeCards = [...this.financeCards, newCardObj];
          break;
        case 'HEALTH':
          this.healthCards = [...this.healthCards, newCardObj];
          break;
        case 'MENTAL_HEALTH':
          this.mentalHealthCards = [...this.mentalHealthCards, newCardObj];
          break;
        case 'PERFORMANCE':
          this.performanceCards = [...this.performanceCards, newCardObj];
          break;
        case 'SOCIAL_LIFE':
          this.socialLifeCards = [...this.socialLifeCards, newCardObj];
          break;
        default:
          console.log('Unknown topic');
          break;
      }
    });

    this.everydayLifeCards.sort(this.compareFunction);
    this.financeCards.sort(this.compareFunction);
    this.healthCards.sort(this.compareFunction);
    this.mentalHealthCards.sort(this.compareFunction);
    this.performanceCards.sort(this.compareFunction);
    this.socialLifeCards.sort(this.compareFunction);
  }

  async setDatabankCards() {
    try {
      await AsyncStorage.setItem(
        this.DATABANK_KEY,
        JSON.stringify(this.databank)
      );
    } catch (error) {
      console.log(`Error saving databank cards to phone memory: ${error}`);
    }
  }
}

export default new DatabankCardStore();
