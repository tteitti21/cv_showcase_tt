import React, { useState } from 'react';
import type { FC } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import type { question } from '../../stores/quizStore';
import { Colors, CommonStyles } from '../../constants';
import CheckBox from '../common/Checkbox';

interface questionValues {
  question: question;
  index: Number;
  quizId: Number;
  review: boolean;
}

const QuizAnswerArea: FC<questionValues> = (props) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [selectedAnswerId, setSelectedAnswerId] = useState<Number | null>(
    props.question.userAnswer
  );

  const checkBoxFunction = (val: any) => {
    setSelected(val.text);
  };

  return (
    <ScrollView>
      {props.question.answers.map((answer) => (
        <TouchableOpacity
          activeOpacity={0.8}
          extraButtonProps={{ rippleColor: Colors.white, exclusive: false }}
          onPress={() => {
            checkBoxFunction(answer);
            (props.question.userAnswer = answer.answerId),
              setSelectedAnswerId(answer.answerId);
          }}
          key={String(answer.answerId)}
          style={styles.questionsContainer}
        >
          <Text
            maxFontSizeMultiplier={1.2}
            minimumFontScale={1}
            style={styles.textStyle}
          >
            {answer.text}
          </Text>
          <View style={styles.checkboxPosition}>
            <CheckBox
              value={
                selected.includes(answer.text) ||
                selectedAnswerId == answer.answerId
              }
              onValueChange={() => checkBoxFunction(answer)}
              boxStyle={styles.checboxStyle}
            />
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    color: 'white',
    fontSize: 15 * CommonStyles.commonFontRatio,
    fontWeight: '500',
    paddingRight: '12%',
  },
  questionsContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: CommonStyles.screenHeight * 0.023,
    backgroundColor: '#847ea1',
    marginTop: 8 * Math.pow(CommonStyles.scalableFontRatio, 0.7),
  },
  checkboxPosition: {
    position: 'absolute',
    right: 26 * CommonStyles.scalableFontRatio,
  },
  checboxStyle: {
    width: 22 * CommonStyles.scalableFontRatio,
    height: 22 * CommonStyles.scalableFontRatio,
    borderColor: Colors.white,
    borderWidth: 1.7 * CommonStyles.scalableFontRatio,
  },
});

export default QuizAnswerArea;
