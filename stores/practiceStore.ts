import { observable, action, makeObservable, configure } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import { DATE_FORMAT_CODE } from '../constants';
import type { Plan } from '../types/Plan';
import type {
  PracticeTopic,
  PracticeDay,
  Practice,
  ShortWeekDay,
} from '../types/Plan';

/* Added configuration to get rid of a linting warning.
https://mobx.js.org/configuration.html#linting-options */
configure({
  enforceActions: 'never',
});

/* Order (indexes) based on Date.getDay() */
const SHORT_DAYS: ShortWeekDay[] = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

const TODAYS_PRACTICE_STORE_KEY = 'TodayPracticeDay';
const PAST_PRACTICES_STORE_KEY = 'PastPractices';
const PAST_PRACTICES_MAX_LENGHT = 100;

class PracticeStore {
  constructor() {
    makeObservable(this, {
      todaysPracticeDay: observable,
      pastPractices: observable,
      initialize: action,
      loadPastPractices: action,
      loadPracticeDay: action,
    });
  }

  todaysPracticeDay: PracticeDay | null = null;

  pastPractices: PracticeDay[] = [];

  totalPoints: number = 0;

  async initialize(plans: Plan[]) {
    await this.loadPastPractices();
    await this.loadPracticeDay(plans);
    await this.loadTotalPoints();
  }

  /* Get practises for a week, emptyWeek = object with keys
  being 2022-11-01 format dates for the week, starting from
  monday, practises are added directly to "emptyWeek" */
  getPractises(emptyWeek: { [date: string]: PracticeTopic[] }, plans: Plan[]) {
    const dates = Object.keys(emptyWeek);

    for (const date of dates) {
      const day = new Date(date).getDay();

      /* For todays practices, pass the specific instances so that it can be marked in
      the component directly. */
      if (date == moment().format(DATE_FORMAT_CODE) && this.todaysPracticeDay) {
        emptyWeek[date] = this.todaysPracticeDay.practiceTopics;
      } else if (date < moment().format(DATE_FORMAT_CODE)) {
        /* If the date is in the past, look for events in past practices. */
        emptyWeek[date] =
          this.pastPractices.find((p) => p.date == date)?.practiceTopics || [];
      } else {
        /* else generate new event to display based on plans. */
        for (const plan of plans) {
          if (plan.practiceDays.includes(SHORT_DAYS[day] as ShortWeekDay)) {
            emptyWeek[date]?.push({
              title: plan.title,
              practices: plan.changePlans.map((practice) => ({
                practice: practice.practise,
                done: false,
                id: practice.id,
              })),
            });
          }
        }
      }
    }

    return emptyWeek;
  }

  async loadPracticeDay(plans: Plan[]): Promise<PracticeDay> {
    this.todaysPracticeDay = null;

    /* Try to load practice day from async storage */
    const todaysPracticeDayString = await AsyncStorage.getItem(
      TODAYS_PRACTICE_STORE_KEY
    );
    if (todaysPracticeDayString)
      this.todaysPracticeDay = JSON.parse(todaysPracticeDayString);

    /* If there are practices found from memory and the date has changed,
    go handle it in past practices. Set todayspractice to null to generate new one. */
    if (this.todaysPracticeDay) {
      if (this.todaysPracticeDay.date != moment().format(DATE_FORMAT_CODE)) {
        await this.populatePastPractices(plans);
        this.todaysPracticeDay = null;
      }
    }

    /* if no practice day is set for today, generate one */
    if (!this.todaysPracticeDay) {
      this.resetPracticeDay(plans);
      await this.savePracticeDay();
    }
    return this.todaysPracticeDay as PracticeDay;
  }

  async savePracticeDay() {
    await AsyncStorage.setItem(
      TODAYS_PRACTICE_STORE_KEY,
      JSON.stringify(this.todaysPracticeDay)
    );
  }

  resetPracticeDay(plans: Plan[]) {
    this.todaysPracticeDay = this.newPracticeDayFromPlans(plans);
  }

  newPracticeDayFromPlans(plans: Plan[]): PracticeDay {
    /* empty practice day */
    const practiceDay: PracticeDay = {
      date: moment().format(DATE_FORMAT_CODE),
      practiceTopics: [],
    };

    /* if a plan is made, generate practice topics from it */
    if (plans) {
      const day = SHORT_DAYS[new Date(Date.now()).getDay()];

      for (const plan of plans) {
        if (plan.practiceDays.includes(day as ShortWeekDay)) {
          practiceDay.practiceTopics.push({
            title: plan.title,
            practices: plan.changePlans.map((practice) => ({
              practice: practice.practise,
              done: false,
              id: practice.id,
            })),
          });
        }
      }
    }
    return practiceDay;
  }

  async loadPastPractices() {
    const pastPracticesString = await AsyncStorage.getItem(
      PAST_PRACTICES_STORE_KEY
    );
    if (pastPracticesString)
      this.pastPractices = JSON.parse(pastPracticesString);
    else this.pastPractices = [];
  }

  async savePastPractices() {
    await AsyncStorage.setItem(
      PAST_PRACTICES_STORE_KEY,
      JSON.stringify(this.pastPractices)
    );
  }

  async populatePastPractices(plans: Plan[]) {
    /* When date has changed, used to save last practice day and if more than 1 day has passed,
    fill undone practices into past practices. */
    if (!this.todaysPracticeDay) return;

    /* add last (todays) practices to past practices, slice if the list if too long.
    Account for a duplicate day as well as future days in case the device time has been tempered with.*/
    const todaysPracticeDayDate = this.todaysPracticeDay.date;
    const duplicate = this.pastPractices.findIndex(
      (pDay) => pDay.date == todaysPracticeDayDate
    );

    /* Replace duplicate past practice day, or push a new one. */
    if (duplicate != -1) {
      this.pastPractices[duplicate] = this.todaysPracticeDay;
    } else {
      this.pastPractices.push(this.todaysPracticeDay);
    }
    /* Remove future days from past practices.
    Remove total points based on removed done practices.*/
    const now = moment().format(DATE_FORMAT_CODE);

    this.pastPractices = this.pastPractices.filter((pDay) => {
      const keepDay = pDay.date < now;
      return keepDay;
    });

    if (this.pastPractices.length > PAST_PRACTICES_MAX_LENGHT)
      this.pastPractices = this.pastPractices.slice(
        this.pastPractices.length - PAST_PRACTICES_MAX_LENGHT
      );

    /* calculate the difference between last (todays) practice day and today */
    const lastPracticeDay = moment(
      this.todaysPracticeDay.date,
      DATE_FORMAT_CODE
    );
    const currentDay = moment();
    const daysBetween = currentDay.diff(lastPracticeDay, 'days') - 1;

    /* loop through the days between,
    look for plans that have practices set for the weekday,
    add practices as unchecked to past practices,
    slice if the list is too long */
    if (daysBetween > 0) {
      for (let i = 0; i < daysBetween; i++) {
        lastPracticeDay.add(1, 'd');
        const shortDay: ShortWeekDay = SHORT_DAYS[
          lastPracticeDay.day()
        ] as ShortWeekDay;

        const pastPracticeDay: PracticeDay = {
          date: lastPracticeDay.format(DATE_FORMAT_CODE),
          practiceTopics: plans
            .filter((p) => p.practiceDays.includes(shortDay))
            .map<PracticeTopic>((p) => ({
              title: p.title,
              practices: p.changePlans.map<Practice>((change) => ({
                practice: change.practise,
                done: false,
                id: change.id,
              })),
            })),
        };

        this.pastPractices.push(pastPracticeDay);

        if (this.pastPractices.length > PAST_PRACTICES_MAX_LENGHT)
          this.pastPractices = this.pastPractices.slice(
            this.pastPractices.length - PAST_PRACTICES_MAX_LENGHT
          );
      }
    }

    await this.savePastPractices();
  }

  async loadTotalPoints() {
    let sumOfAllDoneTasks = 0;
    this.pastPractices.forEach((container) => {
      container.practiceTopics.forEach((topic) => {
        topic.practices.forEach((practice) => {
          if (practice.done) {
            sumOfAllDoneTasks += 1;
          }
        });
      });
    });
    this.todaysPracticeDay?.practiceTopics.forEach((topic) => {
      topic.practices.forEach((practice) => {
        if (practice.done) {
          sumOfAllDoneTasks += 1;
        }
      });
    });
    this.totalPoints = sumOfAllDoneTasks;
  }

  lastTimePractices() {
    if (this.pastPractices.length == 0) return '0\u2005/\u20050';
    let done = 0;
    let total = 0;
    const practiceDay = this.pastPractices.slice(-1)[0];
    if (practiceDay) {
      practiceDay.practiceTopics.forEach((topic) => {
        topic.practices.forEach((practice) => {
          total += 1;
          done += practice.done ? 1 : 0;
        });
      });
    }
    return `${done}\u2005/\u2005${total}`;
  }

  lastWeek() {
    if (this.pastPractices.length == 0) return '0\u2005/\u20050';
    let done = 0;
    let total = 0;
    const practiceDays = this.pastPractices.slice(-7);
    practiceDays.forEach((practiceDay) => {
      practiceDay.practiceTopics.forEach((topic) => {
        topic.practices.forEach((practice) => {
          total += 1;
          done += practice.done ? 1 : 0;
        });
      });
    });

    return `${done}\u2005/\u2005${total}`;
  }
}

export default new PracticeStore();
