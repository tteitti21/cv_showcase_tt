/* Main screen that lists all the plans and
lets the user edit them */

import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  AppState,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import RNDateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {
  SubScreenContainer,
  LogoCommon,
  BaseModal,
  ButtonWithIcon,
} from '../../components/common';
import PlanStore from '../../stores/planStore';
import type { Plan } from '../../types/Plan';
import {
  Colors,
  CommonStyles,
  ScalingMultipliers as SM,
} from '../../constants';
import ShadedButton from '../../components/common/ShadedButton';
import NotificationStore from '../../stores/NotificationStore';
import type { Permissions } from '../../stores/NotificationStore';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import Toast from 'react-native-root-toast';
import { ScrollViewWithIndicator } from '../../components/common/ScrollViewWithIndicator';
import { runInAction, toJS } from 'mobx';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const PlanMainScreen = () => {
  const appState = useRef(AppState.currentState);

  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  const [plans, setPlans] = React.useState<Plan[]>([]);
  const [timePickerVisible, setTimePickerVisible] =
    React.useState<boolean>(false);

  /* local states of reminder and tracing times */
  const [reminderTime, setReminderTime] = React.useState<string>('');
  const [trackingTime, setTrackingTime] = React.useState<string>('');
  const [notificationTime, setNotificationTime] = React.useState<string>('');
  const [notificationsAllowed, setNotificationsAllowed] =
    React.useState<Permissions>();

  /* used to determine wich time is being changed */
  const [timeIndex, setTimeIndex] = React.useState<0 | 1>(0);
  const setTimes = [setReminderTime, setTrackingTime];

  /* Tracks appstate and causes refresh when returning to foreground */
  React.useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        const fetchPermission = async () => {
          setNotificationsAllowed(
            await NotificationStore.allowsNotificationsAsync()
          );
        };
        fetchPermission().catch(console.error);
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  React.useEffect(() => {
    if (notificationsAllowed?.error)
      Toast.show('Ilmoitusten sallimisessa tapahtui virhe.', {
        position: Toast.positions.CENTER,
      });
  }, [notificationsAllowed]);

  /* load reminder and tracking times from planstore / phone memory
  format them into HH:mm (08:00) */
  const loadTimes = async () => {
    setReminderTime(PlanStore.reminder.slice(0, 5));
    setTrackingTime(PlanStore.tracking.slice(0, 5));
    setNotificationTime(PlanStore.totalNotificationDate);
  };

  /* open time picker and define the time that's being changed,
  0 - reminder, 1 - tracking */
  const openTimePicker = (functionIndex: 0 | 1) => {
    setTimeIndex(functionIndex);
    setTimePickerVisible(true);
  };

  /* set new time,
  close time picker */
  const setNewTime = (newTime: string) => {
    if (Platform.OS != 'ios') setTimePickerVisible(false);
    const setTimeFunction = setTimes[timeIndex];
    if (setTimeFunction) {
      setTimeFunction(newTime);
    }
  };

  async function loadPlans() {
    if (PlanStore.plans.length == 0) {
      /* If loaded plans exist, use them */
      if (PlanStore.plans.length > 0) {
        setPlans(PlanStore.plans);
        return;
      }

      /* If there are no plans, load answers and refresh plan state */
      await QuestionnaireStore.getSurveyAnswers();
      setPlans([]);
      return;
    }

    /* If phone has plans, use them */
    setPlans(PlanStore.plans);
  }

  React.useEffect(() => {
    if (reminderTime == '') return;
    if (`${reminderTime}:00` == PlanStore.reminder) return;
    runInAction(() => {
      PlanStore.reminder = `${reminderTime}:00`;
    });
    PlanStore.createReminderNotifications();
  }, [reminderTime]);

  React.useEffect(() => {
    if (trackingTime == '') return;
    if (`${trackingTime}:00` == PlanStore.tracking) return;
    runInAction(() => {
      PlanStore.tracking = `${trackingTime}:00`;
    });
    PlanStore.createTrackingNotifications();
  }, [trackingTime]);

  /* Header title and logo */
  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'plan'} />,
    });
    loadPlans();
    loadTimes();
    const fetchPermission = async () => {
      setNotificationsAllowed(
        await NotificationStore.allowsNotificationsAsync()
      );
    };
    fetchPermission().catch(console.error);
  }, []);

  /* Get time for picker, builds a date object for today
  at the time specified in the passed time (reminder or tracking) */
  const getTimeForPicker = (selectedTime: string) => {
    const today = new Date();
    today.setHours(parseInt(selectedTime ? selectedTime.slice(0, 2) : '00'));
    today.setMinutes(parseInt(selectedTime ? selectedTime.slice(3, 5) : '00'));
    return today;
  };

  const notificationTimeText = () => {
    return notificationTime.length > 0 && notificationsAllowed?.granted
      ? `Seuraava toimintakykymittaus\n ${notificationTime}`
      : 'Seuraavaa toimintakykymittauksen\nmuistutusta ei ole';
  };

  return plans.length > 0 || QuestionnaireStore.savedData.length > 0 ? (
    <SubScreenContainer disableScroll>
      <ScrollViewWithIndicator>
        <View style={{ alignItems: 'center' }}>
          <View style={styles.mainContainer}>
            {/* If plans - show list of plans + add button if <3 plans are present
            If no plans but there are answers - show add button
            If no plans and no answers - show only the text (no plans) */}
            {plans.map((plan, index) => (
              <ShadedButton
                key={plan.title}
                onPress={() =>
                  navigation.navigate('PlanSingleScreen', {
                    plan: toJS(plan),
                    index,
                  })
                }
                text={plan.title}
                buttonHeight={67 * SM.planGenMod}
                buttonWidth={0.55 * SM.planGenMod}
                buttonSpacing={
                  25 * Math.pow(CommonStyles.scalableFontRatio, 0.6)
                }
              />
            ))}
            {plans.length < 3 && (
              <ShadedButton
                onPress={() => navigation.navigate('PlanTopicScreen')}
                text={'Uusi kehityskohde'}
                buttonHeight={67 * SM.planGenMod}
                buttonWidth={0.55 * SM.planGenMod}
                plusIcon
              />
            )}
          </View>
          {/* Reminder and tracking times if notifications allowed */}
          {notificationsAllowed?.granted ? (
            <View style={styles.buttonRow}>
              <View
                style={[
                  styles.pickerButtons,
                  {
                    marginTop: `${SM.planLengthBasedPos - SM.getPlanBoxPositions(plans.length)}%`,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => openTimePicker(0)}
                  style={{ paddingRight: 11 }}
                >
                  <View style={styles.button}>
                    <Text
                      style={styles.buttonText}
                    >{`Muistutus\n${reminderTime ? reminderTime : '--:--'}`}</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => openTimePicker(1)}
                  style={{ paddingLeft: 11 }}
                >
                  <View style={styles.button}>
                    <Text
                      style={styles.buttonText}
                    >{`Seuranta\n${trackingTime ? trackingTime : '--:--'}`}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View
              style={{
                marginHorizontal: 10 * CommonStyles.scalableFontRatio,
                marginBottom: 0,
              }}
            >
              {/* Text if no notifications are allowed, button to allow them in app if can ask again */}
              <Text
                maxFontSizeMultiplier={1.2}
                minimumFontScale={1}
                style={styles.noNotifText}
              >
                {`Ilmoituksia ei ole sallittu. Jos haluat asettaa harjoitteille päivittäiset muistutukset, salli ilmoitukset${notificationsAllowed?.canAskAgain ? '' : ' laitteesi asetuksista'}.`}
              </Text>
              {notificationsAllowed?.canAskAgain && (
                <ButtonWithIcon
                  color={Colors.purpleDark}
                  textStyle={styles.buttonText}
                  title="Salli"
                  onPress={async () => {
                    setNotificationsAllowed(
                      await NotificationStore.askForPermission()
                    );
                  }}
                />
              )}
            </View>
          )}
          <View style={styles.nextMeasurementTimeContainer}>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={styles.nextMeasurementTimeText}
              adjustsFontSizeToFit={true}
            >
              {notificationTimeText()}
            </Text>
          </View>

          {/* Android time picker */}
          {timePickerVisible && Platform.OS != 'ios' && (
            <RNDateTimePicker
              value={getTimeForPicker(
                timeIndex == 0 ? reminderTime : trackingTime
              )}
              is24Hour={true}
              mode={'time'}
              onChange={(time) => {
                if (time.type == 'dismissed') {
                  setTimePickerVisible(false);
                  return;
                }
                if (time.nativeEvent.timestamp) {
                  setNewTime(
                    moment(new Date(time.nativeEvent.timestamp)).format('HH:mm')
                  );
                }
              }}
            />
          )}

          {/* iOS picker in a modal */}
          {Platform.OS == 'ios' && (
            <BaseModal
              isModalVisible={timePickerVisible}
              closeModal={() => setTimePickerVisible(false)}
              title={timeIndex == 0 ? 'Muistutus' : 'Seuranta'}
            >
              <View
                style={{
                  backgroundColor: Colors.white,
                  borderRadius: 10 * CommonStyles.scalableFontRatio,
                }}
              >
                <RNDateTimePicker
                  textColor={Colors.purpleText}
                  value={getTimeForPicker(
                    timeIndex == 0 ? reminderTime : trackingTime
                  )}
                  mode="time"
                  display="spinner"
                  onChange={(time) => {
                    if (time.nativeEvent.timestamp) {
                      setNewTime(
                        moment(new Date(time.nativeEvent.timestamp)).format(
                          'HH:mm'
                        )
                      );
                    }
                  }}
                />
              </View>
              <View style={styles.buttonRow}>
                <TouchableOpacity onPress={() => setTimePickerVisible(false)}>
                  <View style={styles.button}>
                    <Text style={styles.buttonText}>OK</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </BaseModal>
          )}
        </View>
      </ScrollViewWithIndicator>
    </SubScreenContainer>
  ) : (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.4 }}></View>
      <View style={{ flex: 0.2, justifyContent: 'center' }}>
        <Text
          maxFontSizeMultiplier={1.1}
          minimumFontScale={1}
          style={styles.textStyleNoPlan}
        >
          Ei suunnitelmaa
        </Text>
      </View>
      <View style={{ flex: 0.4 }}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    marginTop:
      CommonStyles.screenHeight *
      0.017 *
      Math.pow(CommonStyles.heighToWidthRatio, 1.8),
  },
  button: {
    width: 0.34 * CommonStyles.screenWidth * SM.planGenMod,
    paddingTop: 5,
    paddingBottom: 6,
    backgroundColor: Colors.purpleDark,
    borderRadius: 5,
  },
  pickerButtons: {
    flexDirection: 'row',
    marginTop: '40%',
  },
  buttonText: {
    fontSize: 15 * CommonStyles.commonFontRatio,
    marginTop: -4 * Math.pow(CommonStyles.scalableFontRatio, 0.2),
    marginBottom: -4 * Math.pow(CommonStyles.scalableFontRatio, 0.2),
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
  },
  noNotifText: {
    margin: '5%',
    marginTop: '10%',
    fontSize: 15 * CommonStyles.commonFontRatio,
    textAlign: 'center',
  },
  buttonRow: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  timeTextIOS: {
    fontSize: 20,
  },
  iosWrap: {
    alignItems: 'center',
  },
  textStyleNoPlan: {
    fontSize: 20 * CommonStyles.commonFontRatio,
    color: Colors.planText,
    textAlign: 'center',
  },
  nextMeasurementTimeText: {
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 5 * CommonStyles.scalableFontRatio,
    fontSize: 17 * CommonStyles.commonFontRatio,
    paddingTop: 2,
    color: Colors.planText,
    lineHeight: 32 * CommonStyles.lineHeight,
  },
  nextMeasurementTimeContainer: {
    backgroundColor: '#b6b3c8',
    paddingTop: 10 * Math.pow(CommonStyles.scalableFontRatio, 0.5),
    paddingBottom: 15 * Math.pow(CommonStyles.scalableFontRatio, 0.5),
    marginVertical: 40 * Math.pow(CommonStyles.scalableFontRatio, 0.5),
    width: '100%',
  },
});

export default PlanMainScreen;
