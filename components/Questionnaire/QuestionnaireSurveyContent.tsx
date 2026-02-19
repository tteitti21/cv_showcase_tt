import React from 'react';
import type { QuestionWithAnswer } from '../../types/Questionnaire';
import { LoadingModal } from '../common';
import QuestionAnwserArea from './QuestionAnwserArea';

interface props {
  questionnaireAnswers: QuestionWithAnswer[];
  currentQuestionNumber: number;
  previousAnswer: number | null | undefined;
}

const QuestionnaireSurveyContent = (props: props) => {
  const currentQuestion = props.questionnaireAnswers[props.currentQuestionNumber];

  if (!currentQuestion) {
    return <LoadingModal visible={true} />;
  }

  return (
    <>
      <QuestionAnwserArea
        question={currentQuestion}
        previousAnswer={props.previousAnswer ? props.previousAnswer : 0}
      />
      <LoadingModal visible={false} />
    </>
  );
};

export default QuestionnaireSurveyContent;
