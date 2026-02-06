// Modal for choosing the practice days from days of week

import React, { useState, useEffect, type JSX } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import { BaseModal, ButtonWithIcon } from '../common';
import type { ShortWeekDay } from '../../types/Plan';
import CheckBox from '../common/Checkbox';

interface props {
  days: ShortWeekDay[];
  visible: boolean;
  closeModal: () => void;
  changePlan: (days: ShortWeekDay[]) => void;
  header?: string;
}

type dayObject = {
  day: string;
  dayForTemplate: ShortWeekDay;
};

const QuestionnairePlanDateModal = (props: props) => {
  const daysFromProps = () => {
    const days = [];
    for (const day of dayObjects) {
      if (props.days.includes(day.dayForTemplate)) {
        days.push(day.day);
      }
    }
    return days;
  };

  const dayObjects: dayObject[] = [
    { day: 'Maanantai', dayForTemplate: 'MO' },
    { day: 'Tiistai', dayForTemplate: 'TU' },
    { day: 'Keskiviikko', dayForTemplate: 'WE' },
    { day: 'Torstai', dayForTemplate: 'TH' },
    { day: 'Perjantai', dayForTemplate: 'FR' },
    { day: 'Lauantai', dayForTemplate: 'SA' },
    { day: 'Sunnuntai', dayForTemplate: 'SU' },
  ];
  const [selectedDays, setSelectedDays] = useState(daysFromProps());
  const daysOfWeek = [
    'Maanantai',
    'Tiistai',
    'Keskiviikko',
    'Torstai',
    'Perjantai',
    'Lauantai',
    'Sunnuntai',
  ];

  useEffect(() => {
    setSelectedDays(daysFromProps());
  }, [props.visible]);

  // Selected days are sorted to right order and changed to short form
  const sortedDaysForTemplate: () => ShortWeekDay[] = () => {
    const days: ShortWeekDay[] = [];
    for (const day of dayObjects) {
      if (selectedDays.includes(day.day)) {
        days.push(day.dayForTemplate);
      }
    }
    return days;
  };

  // Add or delete a day from selectedDays when the checkbox is pressed
  const checkBoxFunction = (val: string) => {
    if (selectedDays.includes(val)) {
      const copy = [...selectedDays];
      const index = copy.findIndex((day) => day === val);
      copy.splice(index, 1);
      setSelectedDays(copy);
      return;
    }
    setSelectedDays((arr) => [...arr, val]);
  };

  // Select all days at once
  const selectAll = () => {
    const copy = [...daysOfWeek];
    setSelectedDays(copy);
  };

  return (
    <BaseModal
      closeModal={() => props.closeModal()}
      onRequestClose={() => props.closeModal()}
      isModalVisible={props.visible}
      title={'Harjoituspäivät'}
      titleMargin={0.02 * CommonStyles.screenHeight}
    >
      <>
        <Text style={style.headerText}>{props.header}</Text>
        {daysOfWeek.map<JSX.Element>((day, index) => (
          <TouchableOpacity
            key={index}
            style={style.daysStyle}
            onPress={() => checkBoxFunction(day)}
          >
            <Text style={style.checkBoxText}>{day}</Text>
            <View>
              <CheckBox
                boxStyle={style.checboxStyle}
                value={selectedDays.includes(day)}
                onValueChange={() => checkBoxFunction(day)}
              />
            </View>
          </TouchableOpacity>
        ))}
      </>
      <View>
        <ButtonWithIcon
          color={Colors.purpleDark}
          title={'Valitse kaikki'}
          onPress={() => {
            selectAll();
          }}
        />
        <ButtonWithIcon
          color={Colors.purpleDark}
          title={'Tallenna'}
          onPress={() => {
            props.changePlan(sortedDaysForTemplate());
          }}
        />
      </View>
    </BaseModal>
  );
};

const style = StyleSheet.create({
  daysStyle: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 0.012 * CommonStyles.screenHeight,
    borderBottomWidth: 2 * CommonStyles.scalableFontRatio,
    borderColor: Colors.white,
    justifyContent: 'space-between',
  },
  checkBoxText: {
    width: '80%',
    color: Colors.white,
    fontSize: 14 * CommonStyles.commonFontRatio,
  },
  headerText: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    paddingBottom: 0.04 * CommonStyles.screenHeight,
    textAlign: 'center',
    fontSize: 19 * CommonStyles.commonFontRatio,
    color: 'white',
  },
  checboxStyle: {
    width: 22 * CommonStyles.scalableFontRatio,
    height: 22 * CommonStyles.scalableFontRatio,
    borderColor: Colors.white,
    borderWidth: 1.7 * CommonStyles.scalableFontRatio,
  },
});

export default QuestionnairePlanDateModal;
