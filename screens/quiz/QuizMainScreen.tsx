/* Home screen for the quiz, list of different topics that open
single quizzes based on the topic */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import QuizStore, { type quiz } from '../../stores/quizStore';
import { LogoCommon } from '../../components/common';
import { Colors } from '../../constants';
import { CommonStyles, ScalingMultipliers as SM } from '../../constants';
import ShadedButtonSquare from '../../components/common/ShadedButtonSquare';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

interface Props {
  icon: any;
  category: number;
  text: any;
}

const QuizMainScreen = () => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  const quizzes = QuizStore.quizzes;
  const infoText =
    'Tältä sivulta löydät leikkimielisiä tietovisoja\nliittyen ' +
    'toimintakyvyn ja hyvinvoinnin tietopankkiin';

  /* Header title and logo */
  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'exercise'} />,
    });
  }, []);

  /** Contains the button and navigates to the screen given as a parameter */
  const QuizNavigator: React.FC<Props> = ({ icon, category, text }) => (
    <ShadedButtonSquare
      icon={icon}
      onPress={() => quizRouter(category)}
      text={text}
    />
  );

  /** Resets each question and then navigates to the screen */
  const quizRouter = (index: number) => {
    quizzes[index]?.questions.forEach(
      (question) => (question.userAnswer = null)
    );
    const quiz = quizzes[index] as quiz;
    navigation.navigate('QuizSingleScreen', { quiz });
  };

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.25 }}></View>
      <View style={{ flex: 0.5, justifyContent: 'flex-end' }}>
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          style={styles.TitleTextStyle}
        >
          Tietovisa
        </Text>
        <View style={styles.wrapperStyle}>
          <Text
            maxFontSizeMultiplier={1}
            minimumFontScale={1}
            style={styles.infoTextStyle}
            adjustsFontSizeToFit
            numberOfLines={2}
          >
            {infoText}
          </Text>
        </View>
      </View>
      <View style={{ flex: 1.85, justifyContent: 'space-around' }}>
        <View style={styles.rowOfMenuItemsStyle}>
          <QuizNavigator
            icon="health"
            category={3}
            text={'Fyysinen\nterveys'}
          />
          <QuizNavigator
            icon="mentality"
            category={0}
            text={'Henkinen\nhyvinvointi'}
          />
        </View>
        <View style={styles.rowOfMenuItemsStyle}>
          <QuizNavigator
            icon="everydaycontrol"
            category={4}
            text={'Arjenhallinta'}
          />
          <QuizNavigator
            icon="finance"
            category={2}
            text={'Talous ja\npalvelut'}
          />
        </View>
        <View style={styles.rowOfMenuItemsStyle}>
          <QuizNavigator
            icon="performance"
            category={1}
            text={'Suoriutuminen'}
          />
          <QuizNavigator
            icon="social"
            category={5}
            text={'Sosiaaliset\nsuhteet'}
          />
        </View>
      </View>
      <View style={{ flex: 0.1, backgroundColor: 'transparent' }}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  TitleTextStyle: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 26 * CommonStyles.commonFontRatio,
    color: Colors.summaryCyanText,
    paddingBottom: 16 * CommonStyles.lineHeight,
  },
  infoTextStyle: {
    textAlign: 'center',
    marginHorizontal: '4%',
    fontSize: 15 * CommonStyles.commonFontRatio,
    color: Colors.summaryCyanText,
    paddingBottom: 18 * CommonStyles.lineHeight,
  },
  wrapperStyle: {
    alignItems: 'center',
  },
  rowOfMenuItemsStyle: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SM.homeQuizDatabankButtonBadding,
  },
});

export default QuizMainScreen;
