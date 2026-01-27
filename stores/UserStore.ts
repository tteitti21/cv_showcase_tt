import { action, makeObservable, observable } from 'mobx';
import CryptoJS from 'crypto-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { makePersistable } from 'mobx-persist-store';

const EXPO_PUBLIC_ANON_KEYGEN = process.env.EXPO_PUBLIC_ANON_KEYGEN;

class UserStore {
  constructor() {
    makeObservable(this, {
      setToken: action,
      // Following props made observable and persistable after removing backend functionality
      anonKey: observable,
      organizationId: observable,
      suborganizationId: observable,
      enrollment: observable,
      image: observable,
      unitName: observable,
      lastActive: observable,
      activeWeekEnds: observable,
      weeksActive: observable,
      privacyPolicyKey: observable,
    });
    makePersistable(this, {
      name: 'userStore',
      properties: [
        'anonKey',
        'organizationId',
        'suborganizationId',
        'enrollment',
        'image',
        'unitName',
        'lastActive',
        'activeWeekEnds',
        'weeksActive',
        'privacyPolicyKey',
      ],
      storage: AsyncStorage,
    });
  }

  anonKey: string | null = null;
  organizationId: number | null = null;
  suborganizationId: number | null = null;
  enrollment: boolean = false;
  image: string | null = null;
  unitName: string | null = null;
  lastActive: string | null = null;
  activeWeekEnds: number | null = null;
  weeksActive: number = 0;
  privacyPolicyKey: string | null = null;

  async setToken(username: string) {
    this.anonKey = CryptoJS.HmacSHA512(
      username,
      'EXPO_PUBLIC_ANON_KEYGEN as any'
    ).toString(CryptoJS.enc.Hex);
    const temp = this.anonKey;
    return temp;
  }

  async setImage(newImageURI: string) {
    this.image = newImageURI;
  }

  async setUnitName(newUnitName: string | null) {
    if (newUnitName) this.unitName = newUnitName;
  }

  async setLastActive(newLastActive: string | null) {
    if (!newLastActive) return;
    const dateObj = new Date(newLastActive);
    let newLastActiveString = `${dateObj.getDate()}.${
      dateObj.getMonth() + 1
    }.${dateObj.getFullYear()}`;
    this.lastActive = newLastActiveString;
  }

  // Calculate when next 7-day week ends (not calendar week) as milliseconds (easier to store in AsyncStorage)
  getNextWeekEnds() {
    const nextWeekEnds = new Date();
    nextWeekEnds.setDate(nextWeekEnds.getDate() + 7);
    nextWeekEnds.setHours(0, 0, 0, 0);
    return nextWeekEnds.getTime();
  }

  // Adds a week to active weeks if today is not in previous 7-day week but a new week (not calendar weeks)
  async setWeeksActive() {
    if (this.activeWeekEnds) {
      const today = new Date();
      const activeWeekEndsDate = new Date(this.activeWeekEnds);
      if (today > activeWeekEndsDate) {
        this.weeksActive += 1;
        this.activeWeekEnds = this.getNextWeekEnds();
      }
    } else {
      this.activeWeekEnds = this.getNextWeekEnds();
      this.weeksActive += 1;
    }
  }

  /* Deletes all app related data from AsyncStorage and cancels notifications
   Will delete ALL data stored in AsyncStorage for this specific app. 
   So using this instead of mobx-persist-store variant takes less code and specification.*/
  async deleteUser() {
    try {
      let keys = await AsyncStorage.getAllKeys();
      await AsyncStorage.multiRemove(keys);
    } catch (error) {
      console.log(`Èrror deleting user: ${error}`);
    }
  }

  /* Get and save privacy policy acceptance */
  async getPrivacyPolicyAccepted() {
    if (!this.privacyPolicyKey) return false;
    return JSON.parse(this.privacyPolicyKey);
  }
  async setPrivacyPolicyAccepter(b: boolean) {
    this.privacyPolicyKey = JSON.stringify(b);
  }
}

export default new UserStore();
