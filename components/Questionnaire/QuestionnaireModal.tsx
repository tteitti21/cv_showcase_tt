// Notification modal that informs the user about practice notification times

import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Platform,
  TouchableOpacity,
  AppState,
} from 'react-native';
import RNDateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import { BaseModal, ButtonWithIcon } from '../common';
import PlanStore from '../../stores/planStore';
import { Colors, CommonStyles } from '../../constants';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import NotificationStore, { type Permissions } from '../../stores/NotificationStore';
import { runInAction } from 'mobx';

const hypher = new Hypher(finnish);

interface props {
  closeModal: () => void;
  practiceNotificationModal: boolean;
}

const PracticeNotificationInfoModal = (props: props) => {
  const [timePickerVisible, setTimePickerVisible] =
    React.useState<boolean>(false);

  /* local states of reminder and tracing times */
  const [reminderTime, setReminderTime] = React.useState<string>('');
  const [trackingTime, setTrackingTime] = React.useState<string>('');

  /* used to determine wich time is being changed */
  const [timeIndex, setTimeIndex] = React.useState<0 | 1>(0);
  const setTimes = [setReminderTime, setTrackingTime];
  const [notificationsAllowed, setNotificationsAllowed] =
    React.useState<Permissions>();

  const appState = useRef(AppState.currentState);

  /* load reminder and tracking times from planstore / phone memory
  format them into HH:mm (08:00) */
  const loadTimes = async () => {
    setReminderTime(
      PlanStore.reminder.length > 0 ? PlanStore.reminder.slice(0, 5) : '08:00'
    );
    setTrackingTime(
      PlanStore.tracking.length > 0 ? PlanStore.tracking.slice(0, 5) : '20:00'
    );
  };

  React.useEffect(() => {
    loadTimes();
    const fetchPermission = async () => {
      setNotificationsAllowed(
        await NotificationStore.allowsNotificationsAsync()
      );
    };
    fetchPermission().catch(console.error);
  }, []);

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

  /* open time picker and define the time thats being changed,
  0 - reminder, 1 - tracking */
  const openTimePicker = (functionIndex: 0 | 1) => {
    setTimeIndex(functionIndex);
    setTimePickerVisible(true);
  };

  /* set new time and close time picker */
  const setNewTime = (newTime: string) => {
    if (Platform.OS != 'ios') setTimePickerVisible(false);
    const setTimeFunction = setTimes[timeIndex];
    if (setTimeFunction) {
      setTimeFunction(newTime);
    }
  };

  /* update new times to planstore and phone memory,
  close modal */
  const saveAndClose = () => {
    if (notificationsAllowed) {
      runInAction(() => {
        PlanStore.reminder = `${reminderTime}:00`;
        PlanStore.tracking = `${trackingTime}:00`;
      });
    }
    props.closeModal();
  };

  /* Get time for picker, builds a date object for today
  at the time specified in the passed time (reminder or tracking) */
  const getTimeForPicker = (selectedTime: string) => {
    const today = new Date();
    today.setHours(parseInt(selectedTime.slice(0, 2)));
    today.setMinutes(parseInt(selectedTime.slice(3, 5)));
    return today;
  };

  const text =
    'Aseta haluamasi ajat harjoitusten ' +
    'muistutusta ja toteutumisen seuran' +
    'taa varten.' +
    '\n\n' +
    'Muistutusaika muistuttaa sinua ha' +
    'luamallasi ajankohdalla itsellesi ' +
    'määrittämistä harjoitteista.' +
    '\n\n' +
    'Seuranta-aika tarkoittaa ajan' +
    'kohtaa, jolloin ohjelma tiedustelee, ' +
    'oletko toteuttanut määrittämäsi har' +
    'joitteet.';

  return props.practiceNotificationModal ? (
    <BaseModal
      title={'Muistutus- ja \nseurantailmoitukset'}
      isModalVisible={true}
      closeModal={props.closeModal}
      titleMargin={20 * CommonStyles.scalableFontRatio}
    >
      {notificationsAllowed?.granted ? (
        <View>
          <Text style={styles.infoText}>{hypher.hyphenateText(text)}</Text>
          <View style={styles.buttonContainer}>
            <ButtonWithIcon
              color={Colors.purpleDark}
              title={`Muistutus: ${reminderTime}`}
              style={styles.buttonStyle}
              textStyle={styles.buttonText}
              onPress={() => openTimePicker(0)}
            />
            <ButtonWithIcon
              color={Colors.purpleDark}
              title={`Seuranta: ${trackingTime}`}
              style={styles.buttonStyle}
              textStyle={styles.buttonText}
              onPress={() => openTimePicker(1)}
            />
          </View>
          <View style={styles.okButtonContainer}>
            <ButtonWithIcon
              color={Colors.purpleDark}
              title={'OK'}
              onPress={saveAndClose}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      ) : (
        <View>
          <Text
            maxFontSizeMultiplier={1.1}
            minimumFontScale={1}
            style={styles.infoText}
          >
            {`Ilmoituksia ei ole sallittu. Jos haluat saada muistutuksen harjoituspäivinä, salli ilmoitukset${notificationsAllowed?.canAskAgain ? '' : ' laitteesi asetuksista'}.`}
          </Text>
          <View style={styles.rowOfButtons}>
            {notificationsAllowed?.canAskAgain && (
              <ButtonWithIcon
                style={{ width: 72 * CommonStyles.scalableFontRatio }}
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
            <ButtonWithIcon
              color={Colors.purpleDark}
              title={`${notificationsAllowed?.canAskAgain ? 'Ohita' : 'OK'}`}
              style={{ width: 72 * CommonStyles.scalableFontRatio }}
              onPress={saveAndClose}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      )}

      <>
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
            <View style={styles.row}>
              <TouchableOpacity onPress={() => setTimePickerVisible(false)}>
                <View
                  style={[
                    styles.buttonStyle,
                    { padding: 10, alignItems: 'center' },
                  ]}
                >
                  <Text style={[styles.buttonText, { color: Colors.white }]}>
                    OK
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </BaseModal>
        )}
      </>
    </BaseModal>
  ) : (
    <BaseModal
      isModalVisible={true}
      closeModal={props.closeModal}
      title={'Valmista tuli!'}
      alignment={'center'}
      position={-60 * CommonStyles.scalableFontRatio}
      titleMargin={30 * CommonStyles.scalableFontRatio}
    >
      <Text
        maxFontSizeMultiplier={1.1}
        minimumFontScale={1}
        style={styles.text}
      >
        {'Suunnitelma on nyt valmis, hienoa!\n'}
      </Text>
      <View style={styles.buttonWrap}>
        <ButtonWithIcon
          color={Colors.purpleDark}
          title="OK"
          onPress={props.closeModal}
        />
      </View>
    </BaseModal>
  );
};

const styles = StyleSheet.create({
  okButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 5 * CommonStyles.scalableFontRatio,
  },
  buttonContainer: {
    width: '65%',
    alignSelf: 'center',
    marginTop: 20 * CommonStyles.scalableFontRatio,
  },
  buttonText: {
    fontWeight: 'bold',
    fontSize: 15.5 * CommonStyles.commonFontRatio,
  },
  buttonStyle: {
    width: 180 * CommonStyles.scalableFontRatio,
    backgroundColor: Colors.purpleDark,
    marginTop: 7 * CommonStyles.scalableFontRatio,
  },
  infoText: {
    fontSize: 15.65 * CommonStyles.commonFontRatio,
    width: '100%',
    alignSelf: 'center',
    lineHeight: 21 * CommonStyles.lineHeight,
    textAlign: 'center',
  },
  timeTextIOS: {
    fontSize: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  text: {
    marginVertical: 10 * CommonStyles.scalableFontRatio,
    fontSize: 14.65 * CommonStyles.commonFontRatio,
    marginTop: -2 * CommonStyles.scalableFontRatio,
    alignSelf: 'center',
  },
  buttonWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  rowOfButtons: {
    flexDirection: 'row',
    margin: '5%',
    justifyContent: 'space-evenly',
  },
  buttonTextDoneModal: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 23 * CommonStyles.commonFontRatio,
    textAlign: 'right',
  },
  button: {
    paddingRight: 10 * CommonStyles.scalableFontRatio,
    marginTop: '1%',
    marginHorizontal: 5,
  },
});

export default PracticeNotificationInfoModal;
