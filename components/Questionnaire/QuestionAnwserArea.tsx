import React, { useState } from 'react';
import type { FC } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Slider } from '@miblanchard/react-native-slider';
import { FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import type { Theme } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Colors, CommonStyles } from '../../constants';
import type { QuestionWithAnswer } from '../../types/Questionnaire';

interface questionValues {
  question: QuestionWithAnswer;
  previousAnswer: number;
}
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    flexDirection: 'column',
    width: '70%',
    alignSelf: 'center',
  },
  textStyle: {
    fontSize: 20 * CommonStyles.commonFontRatio,
    alignSelf: 'center',
    color: Colors.blue,
    textAlign: 'center',
    lineHeight: 34 * CommonStyles.lineHeight,
  },
  previousValue: {
    fontSize: 18 * CommonStyles.commonFontRatio,
    alignSelf: 'center',
    color: Colors.summaryCyanSmallText,
    textAlign: 'center',
    lineHeight: 34 * CommonStyles.lineHeight,
  },
  sliderStyle: {
    height: 10 * CommonStyles.scalableFontRatio,
  },
  sliderThumbStyle: {
    width: 21 * CommonStyles.scalableFontRatio,
    height: 21 * CommonStyles.scalableFontRatio,
    borderRadius: 13 * CommonStyles.scalableFontRatio,
    backgroundColor: Colors.black,
  },
  sliderRailStyle: {
    flex: 1,
    maxHeight: 8 * CommonStyles.scalableFontRatio,
    minHeight: 8 * CommonStyles.scalableFontRatio,
    borderRadius: 6,
  },
  rangeIndicatorStyle: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
  },
  textWrapper: {
    width: '110%',
  },
});

const QuestionAnwserArea: FC<questionValues> = (props) => {
  const theme = useTheme() as Theme & {
    colors: Theme['colors'] & { primaryDark: string };
  };

  const [answer, setAnswer] = useState(props.question.answer);

  const changeProps = (value: number) => {
    // eslint-disable-next-line no-param-reassign
    setAnswer(value);
    props.question.answer = value;
  };

  React.useEffect(() => {
    setAnswer(props.question.answer);
  }, [props.question]);

  React.useEffect(() => {
    if (answer == 0) changeProps(1);
  }, [answer]);

  return (
    <View style={styles.mainContainer}>
      <View style={{ flex: 1.05 }}></View>
      <View style={{ flex: 1.3, justifyContent: 'center' }}>
        <Text
          maxFontSizeMultiplier={1.2}
          minimumFontScale={1}
          style={styles.textStyle}
        >
          {props.question.question}
        </Text>
      </View>
      <View style={{ flex: 0.6, justifyContent: 'center' }}>
        <Slider
          containerStyle={styles.sliderStyle}
          trackStyle={styles.sliderRailStyle}
          step={1}
          thumbStyle={styles.sliderThumbStyle}
          minimumTrackTintColor={'#6d66a3'}
          maximumTrackTintColor={Colors.lightGray}
          minimumValue={0}
          maximumValue={10}
          value={answer}
          onValueChange={(value: number | number[]) =>
            changeProps(Number(value))
          }
        />
      </View>
      <View style={{ flex: 0.3 }}>
        <View style={styles.rangeIndicatorStyle}>
          <TouchableOpacity
            onPress={() => changeProps(answer + Number(1 * answer < 10))}
            disabled={answer == 10}
          >
            <FontAwesome5
              name={'plus'}
              style={{
                fontSize: 18 * CommonStyles.commonFontRatio,
                paddingRight: '2%',
                opacity: answer == 10 ? 0.6 : 1,
                color: answer == 10 ? theme.colors.primaryDark : '#235e5b',
              }}
            />
          </TouchableOpacity>
          <Text
            maxFontSizeMultiplier={1.1}
            minimumFontScale={1}
            style={{
              fontSize: 19.8 * CommonStyles.commonFontRatio,
              fontWeight: 'bold',
              color: '#235e5b',
            }}
          >
            {answer == 0 ? 1 : answer}
          </Text>
          <TouchableOpacity
            onPress={() => changeProps(answer - Number(1 * answer > 1))}
            disabled={answer == 0}
          >
            <FontAwesome5
              name={'minus'}
              style={{
                fontSize: 18 * CommonStyles.commonFontRatio,
                paddingLeft: '2%',
                opacity: answer > 1 ? 1 : 0.6,
                color: answer > 1 ? '#235e5b' : theme.colors.primaryDark,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ flex: 0.75, justifyContent: 'center' }}>
        <View>
          {props.previousAnswer ? (
            <>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.previousValue}
              >
                Edellinen arvo {props.previousAnswer}
              </Text>
            </>
          ) : (
            <Text style={styles.previousValue}></Text>
          )}
        </View>
      </View>
      <View style={{ flex: 2.2 }}></View>
    </View>
  );
};

export default QuestionAnwserArea;
