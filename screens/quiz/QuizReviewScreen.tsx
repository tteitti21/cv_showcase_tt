/* Quiz review screen, overlay to show overall score - 
hide overlay to list questions, answers and markers.
Answers cannot be edited on this screen */

import React from 'react';
import { View, StyleSheet, Text, BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LogoCommon } from '../../components/common';
import QuestionArea from '../../components/quiz/questionArea';
import type { quiz } from '../../stores/quizStore';
import { NavigationContext } from '../../navigation/NavigationContext';
import { CommonStyles } from '../../constants';
import ReviewButton from '../../components/quiz/ReviewButton';
import { Colors } from '../../constants';
import QuizReviewButton from '../../components/quiz/QuizReviewButton';
import type { StackParamList } from '../../types/Navigation';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackScreenProps } from '@react-navigation/stack';
import { ScrollViewWithIndicator } from '../../components/common/ScrollViewWithIndicator';

/* show the results but no individual answers,
show button to view the quiz results in detail, 
show button to go back the main quiz screen, 
show button to play again, */
const QuizSummary = ({
  quiz,
  closeSummary,
  returnToQuizMainScreen,
  playAgain,
}: {
  quiz: quiz;
  closeSummary: () => void;
  returnToQuizMainScreen: () => void;
  playAgain: () => void;
}) => (
  <View style={[styles.wrapperStyle, { flex: 1, flexDirection: 'column' }]}>
    {/* Score display */}
    <Text
      maxFontSizeMultiplier={1.2}
      minimumFontScale={1}
      style={[styles.middleText, { flex: 0.2 }]}
    >
      {`Sait ${quiz.previousScore}/${quiz.questions.length} vastauksista oikein!`}
    </Text>

    <View style={[styles.summaryButtonWrapperStyle, { flex: 1 }]}>
      {/* Button to open detailed results */}
      <ReviewButton onPress={closeSummary} title={'Tarkastele\nvastauksia'} />
      {/* Button to return to main quiz screen */}
      <ReviewButton
        onPress={returnToQuizMainScreen}
        title={'Poistu\ntietovisasta'}
      />

      {/* Button to play the same quiz again */}
      <ReviewButton onPress={playAgain} title={'Pelaa\nuudestaan'} />
    </View>
  </View>
);

/* list the questions with markers for right or wrong */
const QuizAnswersReview = ({
  quiz,
  openSummary,
}: {
  quiz: quiz;
  openSummary: () => void;
}) => {
  /* index is used to visually number the questions for the review */
  let index = 0;
  const getIndex = () => {
    index += 1;
    return index;
  };
  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.15 }}></View>
      <View style={{ flex: 0.75 }}>
        <ScrollViewWithIndicator
          contentContainerStyle={{ alignItems: 'center' }}
        >
          {quiz.questions.map((question) => (
            <QuestionArea
              key={question.question}
              question={question}
              quizId={quiz.quizId}
              index={getIndex()}
              review={true}
            />
          ))}
        </ScrollViewWithIndicator>
      </View>

      <View
        style={{ flex: 0.1, alignItems: 'center', justifyContent: 'center' }}
      >
        <QuizReviewButton onPress={openSummary} title={'Lopeta tarkastelu'} />
      </View>
    </View>
  );
};

const QuizReviewScreen = ({
  route,
}: StackScreenProps<StackParamList, 'QuizReviewScreen'>) => {
  const quiz = route.params.quiz;

  /* State controls which view is being shown, just a x/y score summary
  of review of all questions */
  const [showSummary, setShowSummary] = React.useState<boolean>(true);

  const navigation =
    useNavigation<StackNavigationProp<StackParamList, 'QuizReviewScreen'>>();

  const navContext = React.useContext(NavigationContext);

  /* When navigating back reset the stack,
  used to force reload the quizmain screen */
  const goBackToQuizMain = () => {
    navigation.reset({
      index: 1,
      routes: [{ name: 'MainMenuScreen' }, { name: 'QuizMainScreen' }],
    });
  };

  React.useEffect(() => {
    /* Header title and logo */
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'exercise'} />,
    });

    /* Change the bottom tab back button to refresh quizmain screen */
    navContext?.setBack(() => goBackToQuizMain);

    /* change the function on phone built-in back button to the one that
    forces quizmainscreen reload */
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        goBackToQuizMain();
        return true;
      }
    );

    /* remove the changed functionality */
    return () => {
      backHandler.remove();
      navContext?.setBack(null);
    };
  }, []);

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      {showSummary ? (
        <>
          <View style={{ flex: 0.2 }}></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.titleStyle}>Tietovisa</Text>
            <Text style={styles.subTitleStyle}>Yhteenveto-{quiz?.topic}</Text>
            <QuizSummary
              quiz={quiz}
              closeSummary={() => {
                setShowSummary(false);
              }}
              returnToQuizMainScreen={goBackToQuizMain}
              playAgain={() => {
                quiz.questions.forEach((question) => {
                  /* reset the quiz answers before playing again */
                  question.userAnswer = null;
                });
                navigation.replace('QuizSingleScreen', { quiz });
              }}
            />
          </View>
        </>
      ) : (
        <QuizAnswersReview
          openSummary={() => {
            setShowSummary(true);
          }}
          quiz={quiz}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapperStyle: {
    alignItems: 'center',
  },
  summaryButtonWrapperStyle: {
    alignItems: 'center',
  },
  titleStyle: {
    fontSize: 28 * CommonStyles.commonFontRatio,
    color: Colors.blue,
    alignSelf: 'center',
  },
  subTitleStyle: {
    marginTop: CommonStyles.scalableFontRatio * 10,
    fontSize: 17 * CommonStyles.commonFontRatio,
    color: Colors.blue,
    alignSelf: 'center',
  },
  middleText: {
    marginTop: CommonStyles.scalableFontRatio * 30,
    fontSize: 16 * CommonStyles.commonFontRatio,
  },
});

export default QuizReviewScreen;
