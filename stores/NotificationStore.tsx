/* If a local notification is set to fire when a user has local notification permissions turned off, 
it will still fire at the expected time if the user turns permissions on later. Denying the permission
blocks the notification channel, but doesn't cancel the notifications. */

import * as Notifications from 'expo-notifications';
import { action, makeObservable, observable } from 'mobx';
import type { Plan } from '../types/Plan';
import type { NotificationWeekdayObject } from '../types/Plan';
import { Platform } from 'react-native';

interface ReRoute {
  route: 'kartoitus' | 'seuranta' | 'muistutus';
  type: string;
  id: string;
  planQuestionId?: number;
}

interface Permissions {
  canAskAgain: boolean;
  granted: boolean;
  error?: true;
}

class NotificationStore {
  constructor() {
    makeObservable(this, {
      scheduleLocalNotification: action,
      notificationInitialization: action,
      reRouteData: observable,
    });
  }

  reRouteData: undefined | ReRoute = undefined;

  /** Shows always the notification when it is received*/
  notificationInitialization = async () => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
  };

  /** Checks wether user has granted notification permissions. */
  allowsNotificationsAsync = async (): Promise<Permissions> => {
    try {
      let settings = await Notifications.getPermissionsAsync();
      return {
        granted: !(Platform.OS == 'ios')
          ? settings.android?.importance != 0
          : settings.status == 'granted' ||
            settings.ios?.status ===
              Notifications.IosAuthorizationStatus.PROVISIONAL,
        canAskAgain: settings.canAskAgain,
      };
    } catch (e) {
      console.log(e);
      return {
        granted: false,
        canAskAgain: false,
        error: true,
      };
    }
  };

  askForPermission = async (): Promise<Permissions> => {
    try {
      let settings = await Notifications.requestPermissionsAsync();

      return {
        granted: !(Platform.OS == 'ios')
          ? settings.android?.importance != 0
          : settings.status == 'granted' ||
            settings.ios?.status ===
              Notifications.IosAuthorizationStatus.PROVISIONAL,
        canAskAgain: settings.canAskAgain,
      };
    } catch (e) {
      console.log(e);
      return {
        granted: false,
        canAskAgain: false,
        error: true,
      };
    }
  };

  /** Cancels a notification, otherwise does nothing. */
  cancelNotification = async (id: string | undefined | null) => {
    if (id) {
      try {
        await Notifications.cancelScheduledNotificationAsync(id as string);
      } catch (e) {
        console.log(e);
      }
    }
  };

  cancelAllNotifications = async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (e) {
      console.log(e);
    }
  };

  /** When new survey is made fresh, old notifications will be removed. */
  removeReplacedNotifications = async (plans: Plan[]) => {
    plans.forEach(async (plan) => {
      await this.cancelNotification(plan.notificationId);
    });
  };

  /** Checks if date of the notification is in the past 
   If so, it will be set to undefined to prevent an error from trying to create 
    a notification with past time.*/
  checkForPastDate = async (date: Date | undefined) => {
    if (date && Date.parse(date as unknown as string) < Date.now()) {
      return true;
    }
    return false;
  };

  /** Sets the notification for a plan if there is a time set.
   Returns ID of the set notification. Otherwise returns undefined. */
  scheduleLocalNotification = async (plan: Plan) => {
    if (plan.trackingDate !== undefined) {
      const formattedDate = new Date(plan.trackingDate);
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'OmaToimari seuranta-aika.',
          body: `${plan.title} on ajoitettu tälle päivälle.`,
          data: {
            type: 'seuranta',
            route: 'SingleSurvey',
            planQuestionId: plan.questionId,
          },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: formattedDate,
        },
      });
      return id;
    }
    return undefined;
  };

  //Returns the notification date: the date is 6 months from now or at the beginning of the year if it is less than
  //6 months away, except if the user fills the questionnaire right before the year changes (after a specified date)
  getDateForTotalNotification = () => {
    let now = new Date();
    const limitDate = new Date(`${now.getFullYear()}-12-01`);
    let nextDate = new Date();
    nextDate.setMonth(nextDate.getMonth() + 6);
    const firstOfJanuary = new Date(`${now.getFullYear() + 1}-01-01T12:00`);
    if (now > limitDate) {
      return nextDate;
    } else if (nextDate > firstOfJanuary) {
      return firstOfJanuary;
    } else {
      return nextDate;
    }
  };

  /** Sets the notification to fill the entire Questionnaire. The notification is created even
   * if the notifications are not allowed at the time of calling the method.
    Returns ID of the set notification. Otherwise returns undefined. */
  totalScheduleLocalNotification = async (
    totalNotificationId: string | undefined
  ) => {
    try {
      // Remove previous notification, if there is one
      if (totalNotificationId) {
        await this.cancelNotification(totalNotificationId);
      }
      const notificationDate = this.getDateForTotalNotification();
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'OmaToimari toimintakyvyn kartoitus.',
          body: `Käythän täyttämässä toimintakyvyn kartoituskyselyn`,
          data: {
            type: 'kartoitus',
            route: 'QuestionnaireAnwserScreen',
          },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: notificationDate,
        },
      });
      return { id: id, date: notificationDate };
    } catch (error) {
      console.log(`Error creating total notification: ${error}`);
    }
  };

  // Sets a weekly notification for reminder/tracking for a given weekday
  // Returns ID of the set notification. Otherwise returns undefined.
  scheduleWeeklyNotification = async (
    notificationWeekdayObject: NotificationWeekdayObject,
    hours: number,
    minutes: number,
    typeString: 'harjoitus' | 'seuranta'
  ) => {
    const hasPushNotificationPermissionGranted =
      await this.allowsNotificationsAsync();
    if (hasPushNotificationPermissionGranted.granted) {
      let notificationString = ``;
      if (typeString === 'harjoitus')
        notificationString = `Olet asettanut tavoitteeksi harjoitella tänään:`;
      else
        notificationString = `Käythän merkkaamassa kalenteriin mitä näistä harjoitteista suoritit tänään:`;
      notificationWeekdayObject.planTitles.map((planTitle) => {
        notificationString = notificationString.concat(`\n${planTitle}`);
      });

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: `OmaToimari päivittäinen ${typeString}muistutus`,
          body: notificationString,
          data: {
            type: 'muistutus',
            route: 'CalendarWeekScreen',
          },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
          hour: hours,
          minute: minutes,
          repeats: true,
          weekday: notificationWeekdayObject.numOfDay,
        },
      });
      return id;
    }
    console.log('No notifications allowed');
    return undefined;
  };
}

export default new NotificationStore();
export type { Permissions };
