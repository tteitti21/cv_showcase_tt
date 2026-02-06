/* Screen where an individual quiz is answered.
Questions and answers in the quiz are listed here */

import { useState } from 'react';
import React from 'react';
import { StyleSheet, BackHandler, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LogoCommon } from '../../components/common';
import QuizStore from '../../stores/quizStore';
import { NavigationContext } from '../../navigation/NavigationContext';
import QuizSurveyContent from '../../components/quiz/QuizSurveyContent';
import ProgressBarButton from '../../components/Questionnaire/ProgressBarButton';
import { LoadingModal } from '../../components/common';
import { Colors, CommonStyles } from '../../constants';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import type {
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const hypher = new Hypher(finnish);

type contentType = 'Quiz' | 'QuizReview';

const QuizSingleScreen = ({
  route,
}: StackScreenProps<StackParamList, 'QuizSingleScreen'>) => {
  const quiz = route.params.quiz;
  const navigation =
    useNavigation<StackNavigationProp<StackParamList, 'QuizSingleScreen'>>();

  /* If there are less than 10 questions, the balls are not allowed to grow too big because of this */
  const modifiedLength = () => {
    if (quiz?.questions.length < 10) {
      return 12;
    } else {
      return quiz?.questions.length;
    }
  };

  const progressBarWidth = 225 * Math.pow(CommonStyles.scalableFontRatio, 0.8);
  const ballsCombinedWidth = progressBarWidth * 0.85;
  const marginCombinedWidth = progressBarWidth * 0.15;
  const ballWidth = Math.floor(ballsCombinedWidth / modifiedLength());
  const ballBorderRadius = ballWidth / 2;
  const marginH = marginCombinedWidth / 2 / modifiedLength();

  /* type of content shown to user */
  const [contentType, setContentType] = useState<contentType>('Quiz');

  /* index of the current question */
  const [currentQuestionNumber, setcurrentQuestionNumber] = useState<number>(0);

  const backFunctions: { [Property in contentType]: () => void } = {
    Quiz: () =>
      currentQuestionNumber == 0
        ? navigation.goBack()
        : setcurrentQuestionNumber(currentQuestionNumber - 1),
    QuizReview: () => setContentType('Quiz'),
  };

  const navContext = React.useContext(NavigationContext);

  /* update back buttons when content type or question/plan indexes are changed */
  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        backFunctions[contentType]();
        return true;
      }
    );
    navContext?.setBack(() => backFunctions[contentType]);

    return () => {
      backHandler.remove();
      navContext?.setBack(null);
    };
  }, [contentType, currentQuestionNumber]);

  // Function for the questionnaire navigation
  const nextQuestion = async () => {
    if (currentQuestionNumber == quiz?.questions.length - 1) {
      return;
    } else {
      setcurrentQuestionNumber(currentQuestionNumber + 1);
      return;
    }
  };

  /* Used to visually number the questions */
  let questionIndex = 0;
  const getQuestionIndex = () => {
    questionIndex += 1;
    return questionIndex;
  };

  /* Header title and logo */
  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'exercise'} />,
    });
  }, []);

  return (
    <>
      {quiz.questions.length !== 0 ? (
        /* Title and sub-title */
        <View style={{ flex: 1, flexDirection: 'column' }}>
          <View style={{ flex: 0.26 }}></View>
          <View style={{ flex: 0.24, justifyContent: 'center' }}>
            <Text
              maxFontSizeMultiplier={1}
              minimumFontScale={1}
              style={styles.titleStyle}
            >
              Tietovisa
            </Text>
            <Text
              maxFontSizeMultiplier={1}
              minimumFontScale={1}
              style={styles.textStyle}
            >
              {quiz?.topic}
            </Text>
          </View>

          {/* Quiz question */}
          <View style={{ flex: 0.3, alignSelf: 'center', width: '90%' }}>
            <View
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
            >
              <View style={{ flex: 1, flexDirection: 'row' }}>
                <Text
                  maxFontSizeMultiplier={1.2}
                  minimumFontScale={1}
                  style={[
                    styles.smallerFont,
                    { flex: 0.1, textAlign: 'center' },
                  ]}
                >
                  {currentQuestionNumber + 1}.
                </Text>
                <Text
                  maxFontSizeMultiplier={1.2}
                  minimumFontScale={1}
                  style={[styles.smallerFont, { flex: 1 }]}
                  android_hyphenationFrequency="full"
                >
                  {hypher.hyphenateText(
                    quiz?.questions[currentQuestionNumber]?.question
                  )}
                </Text>
              </View>
            </View>
          </View>

          {/* Checkbox area */}
          <View style={{ flex: 0.7 }}>
            <QuizSurveyContent
              key={quiz?.questions[currentQuestionNumber]?.questionId}
              quizId={quiz?.quizId}
              question={quiz?.questions[currentQuestionNumber]}
              index={getQuestionIndex()}
            />
          </View>

          {/* Circles */}
          <View
            style={{
              flex: 0.15,
              alignSelf: 'center',
              justifyContent: 'space-around',
            }}
          >
            {
              <View style={{ flexDirection: 'row' }}>
                {Array.from({ length: quiz?.questions.length }).map(
                  (element, index) => (
                    <View
                      key={index}
                      style={[
                        styles.ballBase,
                        {
                          width: ballWidth,
                          marginHorizontal: marginH,
                          borderRadius: ballBorderRadius,
                          borderWidth: currentQuestionNumber >= index ? 0 : 1,
                          backgroundColor:
                            currentQuestionNumber >= index
                              ? Colors.purpleText
                              : undefined,
                        },
                      ]}
                    />
                  )
                )}
              </View>
            }
          </View>

          {/* Button */}
          <View style={[styles.selectButton, { flex: 0.2 }]}>
            {currentQuestionNumber == quiz?.questions.length - 1 ? (
              <ProgressBarButton
                title="Tallenna ja lopeta"
                onPress={() => {
                  QuizStore.setQuizAnswers(quiz?.quizId);
                  navigation.replace('QuizReviewScreen', { quiz });
                }}
              />
            ) : (
              <ProgressBarButton title="Seuraava" onPress={nextQuestion} />
            )}
          </View>
          <View style={{ flex: 0.05 }}></View>
        </View>
      ) : (
        <View
          style={{ alignContent: 'center', justifyContent: 'center', flex: 1 }}
        >
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text style={styles.noQuiztext}>
              Tällä hetkellä ei ole ajankohtaista tietovisaa aiheelle: {'\n'}{' '}
              {quiz.topic}
            </Text>
          </View>
        </View>
      )}
      <LoadingModal visible={false} />
    </>
  );
};

export default QuizSingleScreen;

const styles = StyleSheet.create({
  titleStyle: {
    fontSize: 26 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    color: Colors.blue,
  },
  textStyle: {
    fontSize: 17 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    color: Colors.blue,
  },
  noQuiztext: {
    color: Colors.blue,
    textAlign: 'center',
    fontWeight: '300',
    fontSize: 17 * CommonStyles.commonFontRatio,
    width: '90%',
  },
  selectButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallerFont: {
    fontSize: 17 * CommonStyles.commonFontRatio,
    color: Colors.purpleLight,
  },
  ballBase: {
    aspectRatio: 1,
    borderColor: Colors.purpleText,
  },
});
