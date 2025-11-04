import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import CalendarHeader from 'react-native-calendars/src/calendar/header';
import { Colors, CommonStyles, DATE_FORMAT_VISUAL } from '../../constants';
import moment from 'moment';

interface props {
  selectedWeek: moment.Moment;
  setSelectedWeek: React.Dispatch<React.SetStateAction<moment.Moment>>;
}

function WeekCalendar({ selectedWeek, setSelectedWeek }: props) {
  function renderCalendarHeader(day: Date) {
    return (
      <Text
        maxFontSizeMultiplier={1.1}
        minimumFontScale={1}
        style={styles.monthText}
      >
        Viikko {day.toString()}
      </Text>
    );
  }

  function handleCalendarArrows(amount: number) {
    const newDate = selectedWeek.clone();
    newDate.add(amount, 'w');
    setSelectedWeek(newDate);
  }

  function Arrow({ direction }: { direction: 'left' | 'right' }) {
    return (
      <FontAwesome5
        name={`caret-${direction}`}
        color={Colors.purpleLight}
        size={30 * CommonStyles.commonFontRatio}
      />
    );
  }

  return (
    <View>
      <View style={styles.calendarHeader}>
        <CalendarHeader
          month={selectedWeek.format(DATE_FORMAT_VISUAL)}
          firstDay={1}
          addMonth={handleCalendarArrows}
          hideDayNames={true}
          renderArrow={(direction) => <Arrow direction={direction} />}
          renderHeader={renderCalendarHeader}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  calendarHeader: {
    alignItems: 'flex-start',
  },
  monthText: {
    fontSize: 21 * CommonStyles.commonFontRatio,
    color: Colors.purpleText,
    margin: 10 * CommonStyles.scalableFontRatio,
  },
});

export default WeekCalendar;
