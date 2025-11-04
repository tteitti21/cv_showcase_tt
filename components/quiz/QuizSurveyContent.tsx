import React from 'react';
import QuizAnswerArea from './QuizAnswerArea';

const QuizSurveyContent = (props: any) => {
  return (
    <>
      <QuizAnswerArea
        key={props.question.questionId}
        quizId={props.question.quizId}
        question={props.question}
        index={props.index}
        review={props.review}
      />
    </>
  );
};

export default QuizSurveyContent;
