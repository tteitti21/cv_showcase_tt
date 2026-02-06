import React from 'react';
import type { SetStateAction } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import moment from 'moment';
import { Colors, CommonStyles, DATE_FORMAT_VISUAL } from '../../constants';
import type { Practice, PracticeTopic } from '../../types/Plan';
import CheckBox from '../common/Checkbox';
import practiceStore from '../../stores/practiceStore';

interface props {
  events: {
    [date: string]: PracticeTopic[];
  };
  thisWeek: boolean;
  setEvents: React.Dispatch<
    SetStateAction<{ [date: string]: PracticeTopic[] }>
  >;
}

function Agenda({ events, thisWeek, setEvents }: props) {
  const coordinatesRef = React.useRef<number[]>([]);
  const [ref, setRef] = React.useState<ScrollView | null>(null);
  const indexRef = React.useRef<number>(0);
  const firstRender = React.useRef(true);
  const todaysCoordinate = React.useRef(0);

  /* yyyy-mm-dd formatted date for each day of the
  events */
  let dates: string[];
  try {
    dates = Object.keys(events);
  } catch (e) {
    dates = [];
  }

  //Sets the index of the day to be scrolled to to be today
  React.useEffect(() => {
    const today = new Date().getDay();
    if (today === 0) indexRef.current = 6;
    else indexRef.current = today - 1;
  }, []);

  React.useEffect(() => {
    if (!firstRender.current && thisWeek) {
      ref?.scrollTo({
        y: todaysCoordinate.current,
        animated: true,
      });
    }
    firstRender.current = false;
  }, [thisWeek]);

  /* used to display the week day
  indexing based on Date.getDay() */
  const weekDays = [
    'Sunnuntai',
    'Maanantai',
    'Tiistai',
    'Keskiviikko',
    'Torstai',
    'Perjantai',
    'Lauantai',
  ];

  //Scrolls automatically to today when calendar is opened
  function handleAutoScroll() {
    const coordinate = coordinatesRef.current[indexRef.current];
    if (coordinate !== undefined) {
      todaysCoordinate.current = coordinate;
      ref?.scrollTo({
        y: coordinate,
        animated: true,
      });
    }
  }

  /* Component for checkbox and practise text */
  function PracticeMarking({
    practice,
    today,
    pastDay,
    date,
  }: {
    practice: Practice;
    today: boolean;
    pastDay: boolean;
    date: string;
  }) {
    const [done, setDone] = React.useState(practice.done);

    return (
      <View style={styles.practiceWrapper}>
        <CheckBox
          onValueChange={async () => {
            setDone(!done);
            practice.done = !done;
            setEvents((e) => ({ ...e }));
            if (pastDay) {
              await practiceStore.savePastPractices();
            }
          }}
          value={done}
          boxStyle={{
            ...styles.checboxStyle,
            borderColor: today ? Colors.purpleLight : Colors.white,
          }}
          checkMarkColor={today ? 'purpleLight' : 'white'}
          disabled={!today && !pastDay}
        />
        <Text style={[styles.practiceText, today && styles.practiceTextToday]}>
          {practice.practice}
        </Text>
      </View>
    );
  }

  /* dateString = yyyy-mm-dd formatted date, key of events */
  function renderDay(dateString: string, index: number) {
    const weekDay = new Date(dateString).getDay();
    const today = moment().isSame(dateString, 'day');
    const pastDay = moment().isAfter(dateString, 'day');
    const day = new Date(dateString);
    return (
      <View
        style={[styles.dayWrapper]}
        key={dateString}
        onLayout={(event) => {
          const layout = event.nativeEvent.layout;
          coordinatesRef.current[index] = layout.y;
        }}
      >
        {/* Row for weekday and date */}
        <View style={styles.dayHeader}>
          <Text style={styles.dayAndDateText}>{weekDays[weekDay]}</Text>
          <Text
            style={styles.dayAndDateText}
          >{`${moment(day).format(DATE_FORMAT_VISUAL)}`}</Text>
        </View>

        <View style={[styles.day, today && styles.dayToday]}>
          {/* Text for day where no practises are added */}
          {events[dateString]?.length == 0 && (
            <Text
              maxFontSizeMultiplier={1.2}
              minimumFontScale={1}
              style={[
                styles.noPractiseText,
                today && styles.noPractiseTextToday,
              ]}
            >
              Ei harjoitteita
            </Text>
          )}

          {events[dateString]?.map((topic) => (
            <View
              style={styles.topicWrapper}
              key={`${dateString}${topic.title}`}
            >
              <Text
                key={topic.title}
                style={[styles.topicText, today && styles.topicTextToday]}
              >
                {topic.title}
              </Text>
              {topic.practices.map((practice, index) => (
                <PracticeMarking
                  key={`${dateString}${topic.title}-${index}`}
                  practice={practice}
                  today={today}
                  pastDay={pastDay}
                  date={dateString}
                />
              ))}
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      ref={(ref) => {
        setRef(ref);
      }}
      onLayout={handleAutoScroll}
    >
      {dates.map(renderDay)}
    </ScrollView>
  );
}

/* styles name xxxToday are override styles for
conditionally adjust required styles for the current day */
const styles = StyleSheet.create({
  dayWrapper: {
    marginBottom: CommonStyles.screenHeight * 0.014,
  },
  dayHeader: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingBottom: 3 * CommonStyles.scalableFontRatio,
    width: '93%',
    alignSelf: 'center',
  },
  dayAndDateText: {
    fontSize: 15 * CommonStyles.commonFontRatio,
  },
  day: {
    paddingVertical: CommonStyles.screenHeight * 0.012,
    paddingHorizontal: 17 * CommonStyles.scalableFontRatio,
    backgroundColor: Colors.purpleLight,
    width: '93%',
    alignSelf: 'center',
  },
  dayToday: {
    backgroundColor: Colors.white,
    borderWidth: 2 * CommonStyles.scalableFontRatio,
    borderColor: Colors.purpleLight,
  },
  topicWrapper: {
    marginBottom: 10 * CommonStyles.scalableFontRatio,
  },
  practiceWrapper: {
    flexDirection: 'row',
    marginTop: 10 * CommonStyles.scalableFontRatio,
    marginLeft: 10 * CommonStyles.scalableFontRatio,
  },
  practiceText: {
    marginLeft: '5%',
    maxWidth: '90%',
    fontSize: 14 * CommonStyles.commonFontRatio,
    color: Colors.white,
  },
  practiceTextToday: {
    color: Colors.purpleLight,
  },
  topicText: {
    fontSize: 15 * CommonStyles.commonFontRatio,
    color: Colors.white,
  },
  topicTextToday: {
    color: Colors.purpleLight,
  },
  noPractiseText: {
    fontSize: 17 * CommonStyles.commonFontRatio,
    color: Colors.white,
  },
  noPractiseTextToday: {
    color: Colors.purpleLight,
  },
  checboxStyle: {
    width: 18 * CommonStyles.scalableFontRatio,
    height: 18 * CommonStyles.scalableFontRatio,
    borderColor: Colors.white,
    borderWidth: 1.5 * CommonStyles.scalableFontRatio,
  },
});

export default Agenda;
