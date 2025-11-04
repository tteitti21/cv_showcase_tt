import React from 'react';
import { QuestionWithAnswer } from '../../types/Questionnaire';
import { LoadingModal } from '../common';
import QuestionAnwserArea from './QuestionAnwserArea';

interface props {
  questionnaireAnswers: QuestionWithAnswer[];
  currentQuestionNumber: number;
  previousAnswer: number | null | undefined;
}

const QuestionnaireSurveyContent = (props: props) => {
  return (
    <>
      <QuestionAnwserArea
        question={props.questionnaireAnswers[props.currentQuestionNumber]}
        previousAnswer={props.previousAnswer ? props.previousAnswer : 0}
      />
      <LoadingModal visible={false} />
    </>
  );
};

export default QuestionnaireSurveyContent;
