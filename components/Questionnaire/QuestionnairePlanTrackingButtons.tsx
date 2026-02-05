import React, { useState } from 'react';
import RNDateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import { ScalingMultipliers as SM } from '../../constants';
import NotificationStore from '../../stores/NotificationStore';
import { BaseModal } from '../common';

interface props {
  changePlan: (val: any) => void;
  previousReminderDate?: string;
}

const QuestionnairePlanTrackingButtons = (props: props) => {
  // If the default Date is changed, change it also to SingleQuestion notifications not allowed part
  const getTomorrow = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0);
    tomorrow.setMinutes(0);
    return tomorrow;
  };

  const [date, setDate] = useState(getTomorrow());
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState<'date' | 'time' | undefined>('date');

  React.useEffect(() => {
    if (props.previousReminderDate) {
      const formatToDate = new Date(props.previousReminderDate);
      setDate(formatToDate);
    }
  }, [props.previousReminderDate]);

  const dateHandler = (
    event: DateTimePickerEvent,
    selectedDate: Date | undefined
  ) => {
    if (!selectedDate) return;
    if (event.type === 'dismissed') {
      if (Platform.OS != 'ios') setShow(false);
      saveHandler(date);
    } else if (mode === 'date') {
      if (Platform.OS != 'ios') setShow(false);
      setDate(selectedDate);
      saveHandler(selectedDate);
    } else {
      const currentDate = date;
      const hours = selectedDate.getHours();
      const minutes = selectedDate.getMinutes();
      currentDate.setHours(hours);
      currentDate.setMinutes(minutes);
      setDate(currentDate);
      if (Platform.OS != 'ios') setShow(false);
      saveHandler(currentDate);
    }
  };

  const showDatePicker = () => {
    setMode('date');
    setShow(true);
  };

  const showTimePicker = () => {
    setMode('time');
    setShow(true);
  };

  const saveHandler = async (selectedDate: Date) => {
    if (!(await NotificationStore.checkForPastDate(selectedDate))) {
      const stringifiedDate = selectedDate.toISOString();
      props.changePlan({
        value: stringifiedDate,
        editIndex: 0,
        title: 'trackingDate',
      });
    } else {
      Alert.alert(
        'Huom!',
        'Mennyttä aikaa ei voida asettaa, muistutusta ei luoda.'
      );
    }
  };

  const getDateAsString = () =>
    `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;

  const getTime = () => {
    const minutes =
      date.getMinutes().toString().length === 1
        ? `0${date.getMinutes()}`
        : date.getMinutes().toString();
    const hours =
      date.getHours().toString().length === 1
        ? `0${date.getHours()}`
        : date.getHours();
    return `${hours}:${minutes}`;
  };

  return (
    <View style={styles.buttonContainer}>
      <>
        <TouchableOpacity
          onPress={() => showDatePicker()}
          style={{ paddingRight: 11 }}
        >
          <View style={styles.button}>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={styles.buttonText}
            >{`Päivämäärä\n${getDateAsString()}`}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => showTimePicker()}
          style={{ paddingLeft: 11 }}
        >
          <View style={styles.button}>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={styles.buttonText}
            >{`Kellonaika\n${getTime()}`}</Text>
          </View>
        </TouchableOpacity>
      </>
      {
        /* Android date time picker */
        show && Platform.OS != 'ios' && (
          <RNDateTimePicker
            value={date}
            is24Hour={true}
            minimumDate={getTomorrow()}
            mode={mode}
            onChange={dateHandler}
          />
        )
      }
      {
        /* Ios Picker */
        Platform.OS == 'ios' && (
          <BaseModal
            title="Seurantakartoitus"
            isModalVisible={show}
            closeModal={() => setShow(false)}
            onRequestClose={() => setShow(false)}
          >
            <View
              style={{
                backgroundColor: Colors.white,
                borderRadius: 10 * CommonStyles.scalableFontRatio,
              }}
            >
              <RNDateTimePicker
                value={date}
                display={'spinner'}
                textColor={Colors.purpleText}
                style={{ backgroundColor: Colors.white }}
                minimumDate={getTomorrow()}
                mode={mode}
                onChange={dateHandler}
              />
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={() => setShow(false)}>
                <View style={styles.button}>
                  <Text style={styles.buttonText}>OK</Text>
                </View>
              </TouchableOpacity>
            </View>
          </BaseModal>
        )
      }
    </View>
  );
};

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 30,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: Colors.white,
  },
  button: {
    width: 0.34 * CommonStyles.screenWidth * SM.planGenMod,
    paddingTop: 5,
    paddingBottom: 6,
    backgroundColor: Colors.purpleDark,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 15 * CommonStyles.commonFontRatio,
    marginTop: -4 * Math.pow(CommonStyles.scalableFontRatio, 0.2),
    marginBottom: -4 * Math.pow(CommonStyles.scalableFontRatio, 0.2),
    fontWeight: 'bold',
    color: Colors.white,
    textAlign: 'center',
  },
});
export default QuestionnairePlanTrackingButtons;
