import React, { useEffect, useState } from 'react';
import type { FC } from 'react';
import { BackHandler, View, StyleSheet, Text } from 'react-native';
import _ from 'lodash';
import { Colors, CommonStyles } from '../../constants';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import QuestionnairePreviewContent from '../../components/Questionnaire/QuestionnairePreviewContent';
import type { QuestionWithAnswer } from '../../types/Questionnaire';
import type { OldAnswers } from '../../types/Questionnaire';
import QuestionnairePreviewInfoContent from '../../components/Questionnaire/QuestionnairePreviewInfoContent';
import { NavigationContext } from '../../navigation/NavigationContext';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

type contentType = 'Loading' | 'Summary' | 'SingleHistory' | 'TotalHistory';

const QuestionnaireHistoryScreen: FC<any> = () => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();
  const navContext = React.useContext(NavigationContext);

  /* stores all copies of questions in the active survey, a question
  includes an answer: number */
  const [questionnaireAnwsers, setquestionnaireAnwsers] = useState<
    Omit<QuestionWithAnswer, 'questionPresentation'>[]
  >([]);
  const [infoCategoryData, setInfoCategoryData] = useState<
    (string | QuestionWithAnswer[])[]
  >([]);
  /* title of the topic opened for detailed view from summary graph */
  const [infoCategoryDataName, setInfoCategoryDataName] = useState<string>('');
  const [contentType, setContentType] = useState<contentType>('Loading');

  useEffect(() => {
    /* get the latest answers if there are any. Take the last answers date and find all related
    answers based on the date. */
    if (
      QuestionnaireStore.savedData.length > 0 &&
      questionnaireAnwsers.length === 0
    ) {
      const allPreviousAnswers: OldAnswers[] = QuestionnaireStore.savedData;
      const formattedData = allPreviousAnswers
        .map((question) => {
          return {
            id: question.questionId,
            question: question.question,
            title: question.title,
            answer: question.answers[question.answers.length - 1]?.answer,
            createdAt: question.answers[question.answers.length - 1]?.createdAt,
            updatedAt: question.answers[question.answers.length - 1]?.createdAt,
          };
        })
        .filter((item) => item.answer !== undefined) as Omit<
        QuestionWithAnswer,
        'questionPresentation'
      >[];
      setquestionnaireAnwsers(formattedData);
      setContentType('Summary');
    }
  }, []);

  /* Back functionality based on content type */
  const backFunctions: { [Property in contentType]: () => void } = {
    Loading: () => {
      navigation.goBack();
    },
    SingleHistory: () => {
      setContentType('Summary');
    },
    TotalHistory: () => {
      setContentType('SingleHistory');
    },
    Summary: () => {
      navigation.goBack();
    },
  };

  /* Update back functions when content is changed */
  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        backFunctions[contentType]();
        return true;
      }
    );

    navContext?.setBack(() => backFunctions[contentType]);

    /* Reset back buttons when unmounting from the screen */
    return () => {
      backHandler.remove();
      navContext?.setBack(null);
    };
  }, [contentType]);

  /* open a detailed view of answers for a topic, opened from summary graph */
  const infoDataScreenOpenFunct = (
    categoryData: (string | QuestionWithAnswer[])[],
    topic: string
  ) => {
    setInfoCategoryData(categoryData);
    setInfoCategoryDataName(topic);
    setContentType('SingleHistory');
  };

  return (
    <>
      {contentType === 'Summary' && (
        <QuestionnairePreviewContent
          questionnaireAnwsers={questionnaireAnwsers}
          infoDataScreenOpenFunct={(
            val: (string | QuestionWithAnswer[])[],
            name: string
          ) => infoDataScreenOpenFunct(val, name)}
          history={true}
        />
      )}

      {contentType === 'SingleHistory' && (
        <QuestionnairePreviewInfoContent
          infoCategoryData={infoCategoryData as QuestionWithAnswer[][]}
          infoCategoryDataName={infoCategoryDataName}
          history={true}
          contentType={contentType}
          setContentType={(val) => setContentType(val)}
        />
      )}

      {contentType === 'TotalHistory' && (
        <QuestionnairePreviewInfoContent
          infoCategoryData={infoCategoryData as QuestionWithAnswer[][]}
          contentType={contentType}
          setContentType={(val) => setContentType(val)}
        />
      )}

      {contentType === 'Loading' && (
        <View style={{ flex: 1, flexDirection: 'column' }}>
          <View style={{ flex: 0.9 }}></View>
          <View style={{ flex: 0.2 }}>
            <Text style={style.textStyleNoAnswers}>Ei aiempia vastauksia</Text>
          </View>
          <View style={{ flex: 1.1 }}></View>
        </View>
      )}
    </>
  );
};

const style = StyleSheet.create({
  textStyleNoAnswers: {
    fontSize: 20 * CommonStyles.commonFontRatio,
    color: Colors.planText,
    textAlign: 'center',
  },
});

export default QuestionnaireHistoryScreen;
