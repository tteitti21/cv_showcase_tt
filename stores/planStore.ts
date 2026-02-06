import { observable, action, makeObservable } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { indexOf } from 'lodash';
import practiceStore from './practiceStore';
import type { Plan } from '../types/Plan';
import type { NotificationWeekdayObject } from '../types/Plan';
import NotificationStore from './NotificationStore';
import QuestionnaireStore from './QuestionnaireStore';
import { makePersistable } from 'mobx-persist-store';

class PlanStore {
  constructor() {
    makeObservable(this, {
      plans: observable,
      planArchive: observable,
      reminder: observable,
      tracking: observable,
      reminderIds: observable,
      trackingIds: observable,
      totalNotificationId: observable,
      totalNotificationDate: observable,
      updatePlans: action,
      savePlans: action,
      updateWithID: action,
      updateSingleWithID: action,
      storePlans: action,
      clearPlans: action,
      createNotificationToFillEntireSurvey: action,
      createWeeklyNotifications: action,
    });
    makePersistable(this, {
      name: 'planStore',
      properties: [
        'plans',
        'planArchive',
        'reminder',
        'tracking',
        'reminderIds',
        'trackingIds',
        'totalNotificationId',
        'totalNotificationDate',
      ],
      storage: AsyncStorage,
    });
  }

  /* List to store the use created plans (1-3) */
  plans: Plan[] = [];

  /* Archive of old plans, only the newest plan is kept for each question (id) */
  planArchive: Plan[] = [];

  /* Saves the notification id and date to fill survey after six months from previous filling */
  totalNotificationId: string | undefined = '';
  totalNotificationDate: string = ``;

  /* reminder and tracking times for (daily) notifications 
  format HH:mm:ss (08:00:00), used for event templates */
  reminder: string = '';
  tracking: string = '';

  reminderIds: (string | undefined)[] = [];
  trackingIds: (string | undefined)[] = [];

  async initialize() {
    await practiceStore.initialize(this.plans);
  }

  async createReminderNotifications() {
    const hours = Number(this.reminder.slice(0, 2));
    const minutes = Number(this.reminder.slice(3, 5));

    const newIdArray = await this.createWeeklyNotifications(
      hours,
      minutes,
      this.reminderIds,
      'harjoitus'
    );
    this.reminderIds = newIdArray ? newIdArray : [];
  }

  async createTrackingNotifications() {
    const hours = Number(this.tracking.slice(0, 2));
    const minutes = Number(this.tracking.slice(3, 5));

    const newIdArray = await this.createWeeklyNotifications(
      hours,
      minutes,
      this.trackingIds,
      'seuranta'
    );
    this.trackingIds = newIdArray ? newIdArray : [];
  }

  // Needed to convert the weekdays to right format for weekly notifications
  getWeekdayFromNumber = (num: number) => {
    if (num === 1) return 'SU';
    else if (num === 2) return 'MO';
    else if (num === 3) return 'TU';
    else if (num === 4) return 'WE';
    else if (num === 5) return 'TH';
    else if (num === 6) return 'FR';
    else return 'SA';
  };

  // Cancels previous weekly notifications and creates one weekly notification
  // for every weekday that has been chosen for any practice
  async createWeeklyNotifications(
    hours: number,
    minutes: number,
    idArray: (string | undefined)[],
    typeString: 'harjoitus' | 'seuranta'
  ) {
    idArray.map(async (id) => await NotificationStore.cancelNotification(id));

    const notificationWeekdayObjects: NotificationWeekdayObject[] = [];
    // Go through the weekdays based on the weekday numbering needed for weekly notification.
    // Add the title of the practice to every weekday the user has chosen as a practice day for it
    for (let i = 1; i < 8; i++) {
      const notificationWeekdayObject: NotificationWeekdayObject = {
        numOfDay: i,
        planTitles: [],
      };
      this.plans.map((plan) => {
        if (plan.practiceDays.includes(this.getWeekdayFromNumber(i))) {
          notificationWeekdayObject.planTitles.push(plan.title);
        }
      });
      if (notificationWeekdayObject.planTitles.length > 0) {
        notificationWeekdayObjects.push(notificationWeekdayObject);
      }
    }

    //Create notifications only if there are practice days
    if (notificationWeekdayObjects.length === 0) return;

    const newIdArray: (string | undefined)[] = await Promise.all(
      notificationWeekdayObjects.map(async (notificationWeekdayObject) =>
        NotificationStore.scheduleWeeklyNotification(
          notificationWeekdayObject,
          hours,
          minutes,
          typeString
        )
      )
    );
    return newIdArray;
  }

  /** Update plans only doing the updating that is needed.
  Before updating, removes any previous notifications. If the notification was unchanged,
  it will be set automatically again in storeUpdatePlans- function.*/
  async updatePlans(newPlan: Plan) {
    /* find the index of the edited plan */
    const oldPlan = this.plans.find((plan) => plan.title == newPlan.title);

    if (!oldPlan) return;
    const index = indexOf(this.plans, oldPlan);
    await NotificationStore.cancelNotification(newPlan.notificationId);
    const newPlanWithID = await this.updateSingleWithID(newPlan);

    /* replace updated plan and store it in app- and phone memory */
    this.plans[index] = newPlanWithID;
    this.savePlans(this.plans, true);
  }

  /* main function to save the new plans */
  async savePlans(plans: Plan[], update = false) {
    /* store the plans in app memory and phone */
    if (update) {
      this.plans = plans;
    } else {
      await this.storePlans(plans);
    }

    /* list all practices from todays practices that were marked done */
    let donePractices: number[] = [];
    if (practiceStore.todaysPracticeDay) {
      for (const topic of practiceStore.todaysPracticeDay.practiceTopics) {
        donePractices = [
          ...donePractices,
          ...topic.practices.filter((p) => p.done).map((p) => p.id),
        ];
      }
    }

    /* reset todays practices */
    practiceStore.resetPracticeDay(this.plans);

    /* if todays practices still include practices that were marked done earlier,
    update them */
    if (donePractices.length != 0) {
      for (const topic of practiceStore.todaysPracticeDay!.practiceTopics) {
        for (const p of topic.practices) {
          if (donePractices.includes(p.id)) p.done = true;
        }
      }
    }

    await practiceStore.savePracticeDay();
  }

  /** Returns ID from creating notification and updates each plan with that ID */
  async updateWithID(newPlans: Plan[]) {
    const newPlansWithID = await Promise.all(
      newPlans.map(async (plan) => {
        const tempID = await NotificationStore.scheduleLocalNotification(plan);
        plan.notificationId = tempID;
        return plan;
      })
    );

    return newPlansWithID;
  }

  /** Returns ID from creating notification and updates a plan with that ID */
  async updateSingleWithID(newPlan: Plan) {
    const tempID = await NotificationStore.scheduleLocalNotification(newPlan);
    const newPlanWithID = newPlan;
    newPlanWithID.notificationId = tempID;

    return newPlanWithID;
  }

  //Helper function to format the time to string
  addZeroIfNeeded = (num: number) => {
    let numString = ``;
    if (num < 10) {
      numString = `0${num}`;
    } else {
      numString = `${num}`;
    }
    return numString;
  };

  formatDate = (dateObject: Date) => {
    let dateString = ``;
    dateString =
      `${dateObject.getDate()}.${dateObject.getMonth() + 1}.${dateObject.getFullYear()}` +
      `   ${this.addZeroIfNeeded(dateObject.getHours())}:${this.addZeroIfNeeded(dateObject.getMinutes())}`;
    return dateString;
  };

  /**  This will remove previous and add a new notification which triggers after six months, 
       if the new entire questionnaire and its plans has not been saved earlier */
  async createNotificationToFillEntireSurvey() {
    const nextTotalNotification =
      await NotificationStore.totalScheduleLocalNotification(
        this.totalNotificationId
      );
    if (nextTotalNotification) {
      this.totalNotificationId = nextTotalNotification.id;
      this.totalNotificationDate = this.formatDate(nextTotalNotification.date);
    } else {
      this.totalNotificationId = '';
      this.totalNotificationDate = '';
    }
  }

  /** Save the new plans to phones - and applications memory and creates notifications.
   Fetches and saves notification ID to plan. Called from survey. */
  async storePlans(newPlans: Plan[]) {
    try {
      /* Cancel previous plan notification and create new ones */
      await NotificationStore.removeReplacedNotifications(this.plans);
      const newPlansWithID = await this.updateWithID(newPlans);

      /* Archive plans that were completely removed */
      const newPlanIds = newPlans.map((p) => p.questionId);
      const removedPlans = this.plans.filter(
        (p) => !newPlanIds.includes(p.questionId)
      );
      await this.archivePlans(removedPlans);

      /* Save */
      this.plans = newPlansWithID;
    } catch (error) {
      console.log(`Error saving plans: ${error}`);
      newPlans.forEach(async (plan) => {
        await NotificationStore.cancelNotification(plan.notificationId);
      });
    }
  }

  async deletePlan(plan: Plan) {
    this.plans = this.plans.filter((p) => p.questionId != plan.questionId);
    await this.archivePlans([plan]);
    if (plan.notificationId) {
      await NotificationStore.cancelNotification(plan.notificationId);
    }
    await this.savePlans(this.plans, true);
  }

  /* clear all plans from app and phone
  delete the weektemplate and events based on the plans */
  async clearPlans() {
    try {
      this.plans = [];
      this.planArchive = [];
    } catch (error) {
      console.log(`Error removing plans: ${error}`);
    }
  }

  // Cancels all the notifications and empties the plan array
  async cancelAllNotifications() {
    try {
      await NotificationStore.cancelAllNotifications();
      this.plans = [];
      this.reminder = '';
      this.tracking = '';
      this.totalNotificationId = '';
      this.totalNotificationDate = '';
    } catch (error) {
      console.log(`Error canceling plans: ${error}`);
    }
  }

  /* Called when the app is opened. Cleans data from past notifications and cancels and deletes 
  tracking and reminder notification data if notifications are denied */
  async removeIrrelevantNotifications() {
    await this.initialize();

    // Delete a single plan's notification data if it is in the past
    const now = new Date();
    let updatedPlans: boolean = false;
    this.plans.map(async (plan) => {
      if (
        plan.trackingDate &&
        new Date(plan.trackingDate).getTime() - now.getTime() < 0
      ) {
        plan.trackingDate = undefined;
        plan.notificationId = undefined;
        updatedPlans = true;
      }
    });

    // Delete total survey's notification data id if it is in the past
    if (
      this.totalNotificationDate &&
      new Date(this.totalNotificationDate).getTime() - now.getTime() < 0
    ) {
      this.totalNotificationDate = '';
      this.totalNotificationId = '';
    }

    //cancel tracking and reminder notification if notification permissions are not allowed
    if (this.reminderIds.length > 0 || this.trackingIds.length > 0) {
      const permission = await NotificationStore.allowsNotificationsAsync();
      if (!permission.granted) {
        this.reminderIds.map(
          async (id) => await NotificationStore.cancelNotification(id)
        );
        this.trackingIds.map(
          async (id) => await NotificationStore.cancelNotification(id)
        );
        this.tracking = '';
        this.reminder = '';
        this.reminderIds = [];
        this.trackingIds = [];
      }
    }
  }

  /* Add plans into archive, delete older one if same question gets a new plan. */
  async archivePlans(aPlans: Plan[]) {
    for (const plan of aPlans) {
      /* Skip empty plans */
      if (this.isPlanEmpty(plan)) continue;

      /* Try set the previous answer as endValue */
      try {
        const previousAnswers = await QuestionnaireStore.getLastAnswers();
        const pAnswers = previousAnswers.find(
          (q) => q.questionId == plan.questionId
        )?.answers;
        if (!pAnswers || pAnswers.length == 0)
          throw new Error('No previous answers found');
        const pAnswer = pAnswers[pAnswers.length - 1]?.answer;
        plan.endValue = pAnswer;
      } catch (e) {
        console.log(
          `Failed to fetch previous answer to question ${plan.questionId}: ${e}`
        );
      }

      /* Update list */
      this.planArchive = this.planArchive.filter(
        (p) => p.questionId !== plan.questionId
      );
      this.planArchive.push(plan);
    }
  }

  /* Utility to check if plan is empty */
  isPlanEmpty(p: Plan) {
    return (
      p.changeIdentification.length == 0 &&
      p.changePlans.length == 0 &&
      p.changeSubject.length == 0 &&
      p.practiceDays.length == 0
    );
  }
}

export default new PlanStore();
