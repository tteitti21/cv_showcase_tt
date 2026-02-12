import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import moment from 'moment';
import 'moment/locale/fi';
import { observer } from 'mobx-react-lite';
import planStore from '../../stores/planStore';
import practiceStore from '../../stores/practiceStore';
import type { PracticeTopic } from '../../types/Plan';
import WeekCalendar from '../../components/calendar/WeekCalendar';
import Agenda from '../../components/calendar/Agenda';
import { LogoCommon, LoadingOrScreen } from '../../components/common';
import { Colors, CommonStyles, DATE_FORMAT_CODE } from '../../constants';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

function CalendarWeekScreen() {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();
  const [selectedWeek, setSelectedWeek] = useState(
    moment().utc().startOf('isoWeek')
  );
  const [events, setEvents] = useState<{ [date: string]: PracticeTopic[] }>({});
  const [isThisWeek, setThisweek] = useState<boolean>(false);

  // Header title and logo
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'calendar'} />,
    });
  }, [navigation]);

  // Handle week change
  useEffect(() => {
    /* Generate empty week and request practices for it */
    const emptyWeek = generateEmptyWeek(selectedWeek);
    const practises = practiceStore.getPractises(emptyWeek, planStore.plans);
    setEvents(practises);
  }, [selectedWeek]);

  React.useEffect(() => {
    /* When events (week) are changed, if the current view includes this day,
    update todays practices on planstore before change. Events is also updated 
    everytime a practice is marked. */
    const today = moment().format(DATE_FORMAT_CODE);
    const thisWeek = Object.keys(events).includes(today);
    setThisweek(thisWeek);
    if (thisWeek && practiceStore.todaysPracticeDay) {
      practiceStore.todaysPracticeDay.practiceTopics = events[
        today
      ] as PracticeTopic[];
      practiceStore.savePracticeDay();
    }
  }, [events]);

  async function loadPlanStore() {
    await planStore.initialize();
    setSelectedWeek(moment().utc().startOf('isoWeek'));
  }

  // Accepts any day
  // Outputs a generated empty week object
  function generateEmptyWeek(day: moment.Moment) {
    const weekStart = day.clone().utc().startOf('isoWeek');
    const generatedWeek: { [date: string]: [] } = {};
    for (let i = 0; i < 7; i += 1) {
      generatedWeek[weekStart.format(DATE_FORMAT_CODE)] = [];
      weekStart.add(1, 'd');
    }
    return generatedWeek;
  }

  return (
    <LoadingOrScreen startAsync={loadPlanStore}>
      <View style={{ flex: 1, flexDirection: 'column' }}>
        <View style={{ flex: 0.15 }}></View>
        <Text
          maxFontSizeMultiplier={1.1}
          minimumFontScale={1}
          style={[styles.title, { flex: 0.08 }]}
        >
          Kalenteri
        </Text>
        <View style={{ flex: 1.07 }}>
          <WeekCalendar
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
          />
          <Agenda events={events} thisWeek={isThisWeek} setEvents={setEvents} />
        </View>
      </View>
    </LoadingOrScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 25 * CommonStyles.commonFontRatio,
    color: Colors.blue,
    width: '100%',
    textAlign: 'center',
  },
});

export default observer(CalendarWeekScreen);
