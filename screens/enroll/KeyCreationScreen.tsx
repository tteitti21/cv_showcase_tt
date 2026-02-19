import React, { useRef, useState } from 'react';
import type { LayoutChangeEvent, GestureResponderEvent } from 'react-native';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Alert,
  Modal,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';
import { TextInputField } from '../../components/common';
import { Colors, CommonStyles } from '../../constants';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import AuthStore from '../../stores/AuthStore';
import UserStore from '../../stores/UserStore';
import SelectList from '../../components/common/SelectList';
import { ButtonWithIcon } from '../../components/common';

const hypher = new Hypher(finnish);

interface dayData {
  [index: string]: daysInAMonth;
}

interface daysInAMonth {
  [index: string]: number | { value: number }[];
}

type layoutEvent = { layout: object; target: number };

const KeyCreationScreen = () => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  const [sentence, setSentence] = useState<null | string>(null);
  const [day, setDay] = useState<string | undefined>(
    JSON.stringify(new Date().getDate())
  );
  const [month, setMonth] = useState<string | undefined>(
    JSON.stringify(new Date().getMonth() + 1)
  );
  const [year, setYear] = useState<string | undefined>(
    JSON.stringify(new Date().getFullYear())
  );
  const [dataDays, setDataDays] = useState<any>(null);
  const [loaded, setLoaded] = useState<any>(false);
  const [dataYears, setDataYears] = useState<any>(null);
  const [dataMonths, setDataMonths] = useState<any>(null);

  const [resetDay, setResetDay] = useState<boolean>(false);

  const layoutTargets = useRef<number[]>([]);

  const [daySelectShown, setDayShown] = useState<boolean>(false);
  const [monthSelectShown, setMonthShown] = useState<boolean>(false);
  const [yearSelectShown, setYearShown] = useState<boolean>(false);

  const coordinatesRef = React.useRef<number>(0);
  const [ref, setRef] = React.useState<ScrollView | null>(null);

  const [mVisible, setMVisible] = React.useState(true);

  /** Adds the elements target value to list. */
  const addTarget: (event: LayoutChangeEvent) => void = (event) => {
    const nativeEvent = event.nativeEvent as layoutEvent;
    layoutTargets.current.push(nativeEvent.target);
  };

  /** Checks wheter the click was outside the selectors bounds. */
  const outsideClick = (event: GestureResponderEvent) => {
    if (
      layoutTargets.current.includes(
        event.nativeEvent.target as unknown as number
      )
    ) {
      setDayShown(false);
      setMonthShown(false);
      setYearShown(false);
    }
  };

  /** Generates anonymous key */
  const generateKey = async () => {
    if (sentence) {
      const temporalUsername = `${sentence.replace(/[^\w]/gi, '').toUpperCase()}${day}${month}${year}`;
      await AuthStore.register({
        username: temporalUsername,
        OrganizationType: {
          registrationCode: null,
        },
      });
      UserStore.setUnitName(null);
    }
  };

  /** Creates data for each years each months day count.*/
  const createDayData = () => {
    const yearContainer: dayData = {};
    const yearLimit = 1900;
    const currentYear = new Date().getFullYear();

    /* Days in months in regular year (using 2023) */
    const baseMonths: daysInAMonth = {};
    for (let month = 1; month < 13; month++) {
      baseMonths[month] = new Date(2023, month, 0).getDate();
    }

    /* Check each listed years, if a leap year is possible, check with Date
    for Feb days */
    for (let year = yearLimit; year <= currentYear; year++) {
      //
      if (year % 4 == 0) {
        yearContainer[year] = {
          ...baseMonths,
          '2': new Date(year, 2, 0).getDate(),
        };
      } else {
        yearContainer[year] = baseMonths;
      }
    }

    setDataYears(
      [...Array(currentYear - yearLimit + 1)].map((e, i) => ({
        value: yearLimit + i,
      }))
    );
    setDataMonths([...Array(12)].map((e, i) => ({ value: i + 1 })));
    setDataDays(yearContainer);
    setLoaded(true);
  };

  /** Checks whether the chosen month/year combination has less days than currently
   selected day. If so, resets it.
    */
  const filterExtraDays = () => {
    if (year && month) {
      const actualDayCount = new Date(Number(year), Number(month), 0).getDate();
      if (Number(day) > actualDayCount) {
        setResetDay(!resetDay);
        setDay('-');
      }
    }
  };

  // Data structure is created once
  React.useEffect(() => {
    createDayData();
  }, []);

  const text =
    'Annettua tietoa käytetään anonyymitunnuksen luontiin. ' +
    'Puhelimen vaihdon yhteydessä pystyt palauttamaan ' +
    'tunnuksen samoilla vastauksilla.' +
    '\n\n' +
    'Vastauksia ei voida yhdistää käyttäjään, ' +
    'joten niiden hukkuessa tunnusta ei voida palauttaa.\n\n';

  const DropDownTitle: React.FC<any> = ({ title }) => {
    return (
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ flex: 0.15 }}></View>
        <View style={{ flex: 1 }}>
          <Text
            maxFontSizeMultiplier={1.15}
            minimumFontScale={1}
            onLayout={addTarget}
            style={style.boxTitleStyle}
          >
            {title}
          </Text>
        </View>
      </View>
    );
  };

  function handleAutoScroll() {
    if (ref) {
      ref.scrollTo({
        y: coordinatesRef.current,
        animated: true,
      });
    }
  }

  return (
    <Modal visible={mVisible}>
      <View style={{ flex: 1 }}>
        <ScrollView
          ref={(ref) => {
            setRef(ref);
          }}
          onLayout={handleAutoScroll}
        >
          <View
            onTouchStart={outsideClick}
            onLayout={addTarget}
            style={{ flex: 1, flexDirection: 'row' }}
          >
            <View onLayout={addTarget} style={style.horizontalEdges}></View>
            <View
              style={{
                flex: 0.9,
                flexDirection: 'column',
                height: CommonStyles.screenHeight,
                alignSelf: 'center',
                justifyContent: 'center',
              }}
              onLayout={addTarget}
            >
              <View
                onLayout={(event) => {
                  const layout = event.nativeEvent.layout;
                  coordinatesRef.current =
                    layout.y +
                    layout.height -
                    10 * Math.pow(CommonStyles.scalableFontRatio, 0.2);
                  addTarget(event);
                }}
                style={style.verticalEdges}
              />
              <View
                onLayout={addTarget}
                style={[style.containerStyle, { flex: 3.01 }]}
              >
                <Text
                  maxFontSizeMultiplier={1.2}
                  minimumFontScale={1}
                  onLayout={addTarget}
                  style={style.titleText}
                >
                  Tunnuksen luonti
                </Text>
                <View onLayout={addTarget} style={{ flex: 0.15 }}></View>
                <View
                  onLayout={addTarget}
                  style={{ flex: 0.5, flexDirection: 'column' }}
                >
                  <View onLayout={addTarget} style={{ flex: 0.8 }}>
                    <TextInputField
                      textStyle={style.inputTitle}
                      title="Syötä lyhyt lause minkä muistat"
                      width={'100%'}
                      value={sentence ? sentence : undefined}
                      textInputProps={{
                        onChangeText: (text: string) => setSentence(text),
                        maxLength: 70,
                      }}
                      pointers={addTarget}
                    />
                  </View>
                </View>
                <View onLayout={addTarget} style={{ flex: 0.1 }}></View>
                <Text
                  maxFontSizeMultiplier={1.2}
                  minimumFontScale={1}
                  onLayout={addTarget}
                  style={style.subTitle}
                >
                  Valitse merkittävä päivä
                </Text>
                <View onLayout={addTarget} style={style.dropDownTitles}>
                  <View style={{ flex: 0.9 }}>
                    <DropDownTitle title={'Päivä'} />
                  </View>
                  <View onLayout={addTarget} style={{ flex: 0.3 }}></View>
                  <View style={{ flex: 1.3 }}>
                    <DropDownTitle title={'Kuukausi'} />
                  </View>
                  <View onLayout={addTarget} style={{ flex: 0.4 }}></View>
                  <View style={{ flex: 1.0 }}>
                    <DropDownTitle title={'Vuosi'} />
                  </View>
                </View>

                {/* Selection, text and save buttons */}
                <View
                  onLayout={addTarget}
                  style={{ flex: 2.2, flexDirection: 'column' }}
                >
                  {/* Selection boxes, this view will exand down when selection is opened.
            Scrolling the selection only work for touches inside this view (likely
            its children). */}
                  <View
                    style={[
                      { flexDirection: 'row', flex: 0.85 },
                      Platform.OS == 'ios' && { zIndex: 10 },
                    ]}
                    onLayout={addTarget}
                  >
                    <View style={{ flex: 0.9 }} onLayout={addTarget}>
                      {year && month && loaded && (
                        <SelectList
                          dropdownStyles={{ zIndex: 1 }}
                          placeholder={day}
                          setSelected={(val: 'string') => setDay(val)}
                          data={
                            /** Creates a list for a given month with as many elements as the month
                     has days. Each element has a numeric value to represent that date.
                    E.g [{value: 1}, {value: 2} ... {value: 31}] for January
                    */
                            [...Array(dataDays[year][month])].map((e, i) => ({
                              value: i + 1,
                            }))
                          }
                          resetState={resetDay}
                          dropdownShown={daySelectShown}
                          resetdropShown={setDayShown}
                          monthState={monthSelectShown}
                          yearState={yearSelectShown}
                          setMonthShown={setMonthShown}
                          setYearShown={setYearShown}
                        />
                      )}
                    </View>
                    <View style={{ flex: 0.3 }} onLayout={addTarget}></View>
                    <View style={{ flex: 1.3 }} onLayout={addTarget}>
                      {dataMonths && (
                        <SelectList
                          dropdownStyles={{
                            backgroundColor: Colors.purpleLight,
                            zIndex: 1,
                          }}
                          placeholder={month}
                          onSelect={() => filterExtraDays()}
                          setSelected={(val: 'string') => setMonth(val)}
                          data={dataMonths}
                          dropdownShown={monthSelectShown}
                          resetdropShown={setMonthShown}
                          dayState={daySelectShown}
                          yearState={yearSelectShown}
                          setDayShown={setDayShown}
                          setYearShown={setYearShown}
                        />
                      )}
                    </View>
                    <View style={{ flex: 0.4 }} onLayout={addTarget}></View>
                    <View style={{ flex: 1.0 }} onLayout={addTarget}>
                      {dataYears && (
                        <SelectList
                          dropdownStyles={{ zIndex: 1 }}
                          placeholder={year}
                          onSelect={() => filterExtraDays()}
                          setSelected={(val: 'string') => setYear(val)}
                          data={dataYears}
                          dropdownShown={yearSelectShown}
                          resetdropShown={setYearShown}
                          monthState={monthSelectShown}
                          dayState={daySelectShown}
                          setMonthShown={setMonthShown}
                          setDayShown={setDayShown}
                          reverseData={true}
                        />
                      )}
                    </View>
                  </View>

                  {/* Text positioned abs due to view above being expanded upon selection. */}
                  <View
                    onLayout={addTarget}
                    style={{
                      flex: 1.53,
                      flexDirection: 'column',
                      position: 'absolute',
                      width: '100%',
                      zIndex: -1,
                      top: 80 * CommonStyles.scalableFontRatio,
                    }}
                  >
                    <View
                      onLayout={addTarget}
                      style={{ flex: 0.66, zIndex: 0 }}
                    >
                      <Text
                        android_hyphenationFrequency="full"
                        onLayout={addTarget}
                        style={style.infoText}
                      >
                        {hypher.hyphenateText(text)}
                      </Text>
                    </View>
                  </View>
                  <View
                    onLayout={addTarget}
                    style={{
                      flex: 0.3,
                      justifyContent: 'center',
                      alignSelf: 'center',
                    }}
                  >
                    <ButtonWithIcon
                      style={{
                        opacity: sentence && sentence.length > 8 ? 1 : 0.4,
                      }}
                      color={Colors.purpleLight}
                      pointers={addTarget}
                      onPress={async () => {
                        if (sentence && sentence.length >= 8) {
                          Alert.alert(
                            'Vahvistus',
                            'Luodaanko tunnus näillä tiedoilla?',
                            [
                              {
                                text: 'Ei',
                                onPress: () => {},
                                style: 'cancel',
                              },
                              {
                                text: 'Kyllä',
                                onPress: async () => {
                                  try {
                                    await generateKey();
                                    UserStore.enrollment = true;
                                    setMVisible(false);
                                    navigation.navigate('EnrollScreen');
                                  } catch (error: any) {
                                    if (
                                      error.error ===
                                      'This anonymous user already exists'
                                    ) {
                                      Alert.alert(
                                        'Käyttäjä tunnistettu',
                                        'Haluatko ottaa edellisen tunnuksen käyttöön',
                                        [
                                          {
                                            text: 'Ei',
                                            onPress: () => {},
                                            style: 'cancel',
                                          },
                                          {
                                            text: 'Kyllä',
                                            onPress: () => {
                                              if (sentence) {
                                                AuthStore.restore({
                                                  username: `${sentence.replace(/[^\w]/gi, '').toUpperCase}${day}${month}${year}`,
                                                })
                                                  .then(() =>
                                                    navigation.reset({
                                                      index: 0,
                                                      routes: [
                                                        {
                                                          name: 'MainMenuScreen',
                                                        },
                                                      ],
                                                    })
                                                  )
                                                  .catch(() =>
                                                    Alert.alert(
                                                      'Virhe',
                                                      'Tunnuksen käyttöönotossa tapahtui virhe.'
                                                    )
                                                  );
                                              }
                                            },
                                            style: 'destructive',
                                          },
                                        ]
                                      );
                                    } else {
                                      Alert.alert('Virhe', `${error}`);
                                    }
                                  }
                                },
                              },
                            ]
                          );
                        } else {
                          Alert.alert(
                            'Huom',
                            'Lauseessa on oltava vähintään 8 merkkiä.'
                          );
                        }
                      }}
                      title="Tallenna"
                    />
                  </View>
                </View>
              </View>
              <View onLayout={addTarget} style={style.verticalEdges}></View>
            </View>
            <View onLayout={addTarget} style={style.horizontalEdges}></View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const style = StyleSheet.create({
  inputTitle: {
    fontSize: 16 * CommonStyles.scalableFontRatio,
    marginBottom: 10 * CommonStyles.scalableFontRatio,
  },
  containerStyle: {
    backgroundColor: '#a09fb7',
    borderRadius: 20,
    padding: 15,
    paddingTop: 50,
    paddingBottom: 0,
  },
  defaultButtonText: {
    marginLeft: '-12%',
    textAlign: 'center',
    width: '100%',
    color: Colors.white,
    fontWeight: '500',
  },
  infoText: {
    fontSize: 15 * CommonStyles.commonFontRatio,
    lineHeight: 20.5 * CommonStyles.lineHeight,
  },
  boxTitleStyle: {
    color: Colors.white,
    fontWeight: '500',
    fontSize: 13 * CommonStyles.scalableFontRatio,
  },
  horizontalEdges: {
    flex: 0.05,
  },
  verticalEdges: {
    flex: 0.2,
  },
  titleText: {
    flex: 0.2,
    fontSize: 23 * CommonStyles.commonFontRatio,
    alignSelf: 'center',
    color: Colors.white,
  },
  subTitle: {
    flex: 0.22,
    fontSize: 16 * CommonStyles.commonFontRatio,
  },
  dropDownTitles: {
    flex: 0.11,
    flexDirection: 'row',
    paddingBottom: Math.pow(1.5 * CommonStyles.scalableFontRatio, 3),
  },
});

export default KeyCreationScreen;
