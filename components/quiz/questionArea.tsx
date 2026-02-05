import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import type { question } from '../../stores/quizStore';
import { Colors, CommonStyles } from '../../constants';

const correctIcon = require('../../assets/images/icons/correctIcon.png');
const faultyIcon = require('../../assets/images/icons/faultyIcon.png');

const QuestionArea = ({
  question,
  index,
}: {
  question: question;
  index: Number;
  quizId: Number;
  review: boolean;
}) => {
  return (
    <View style={styles.wrapperStyle}>
      {/* Question and image */}
      <View style={styles.titleRowStyle}>
        <View style={{ flex: 0.15 }}></View>
        <Text style={[styles.questionTextStyle, { flex: 0.65 }]}>
          {`${index ? `${index}. ` : ''}${question.question}`}
        </Text>
        <View style={{ flex: 0.1, justifyContent: 'center' }}>
          <Image
            style={styles.imageStyle}
            source={
              question.userAnswer == question.correctAnswer
                ? correctIcon
                : faultyIcon
            }
          ></Image>
        </View>
        <View style={{ flex: 0.1 }}></View>
      </View>

      {/* list of answers */}
      {question.answers.map((answer) => {
        const userAnswer = answer.answerId == question.userAnswer;

        return (
          <View
            key={answer.answerId as number}
            style={[
              styles.textContainer,
              { backgroundColor: userAnswer ? '#847ea1' : Colors.white },
            ]}
          >
            <View style={{ alignSelf: 'center', flexDirection: 'row' }}>
              <View style={{ flex: 0.13 }}></View>
              <Text
                style={[
                  styles.answerText,
                  {
                    flex: 0.62,
                    color: userAnswer ? Colors.white : Colors.purpleLight,
                  },
                ]}
              >
                {answer.text}
              </Text>
              <View style={{ flex: 0.25 }}></View>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  questionTextStyle: {
    fontSize: 15 * CommonStyles.commonFontRatio,
    color: Colors.purpleText,
    marginBottom: CommonStyles.scalableFontRatio * 10,
  },
  imageStyle: {
    width: 30 * CommonStyles.scalableFontRatio,
    height: 30 * CommonStyles.scalableFontRatio,
    alignSelf: 'center',
  },
  wrapperStyle: {
    paddingTop: 30 * CommonStyles.scalableFontRatio,
    paddingBottom: 30 * CommonStyles.scalableFontRatio,
    width: '101%',
  },
  titleRowStyle: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  textContainer: {
    paddingVertical: CommonStyles.screenHeight * 0.008,
    backgroundColor: '#847ea1',
    marginTop: 5 * Math.pow(CommonStyles.scalableFontRatio, 0.7),
    borderWidth: 2 * CommonStyles.scalableFontRatio,
    borderColor: '#847ea1',
  },
  answerText: {
    fontSize: 15 * CommonStyles.commonFontRatio,
  },
});

export default QuestionArea;
