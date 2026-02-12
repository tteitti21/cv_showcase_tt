import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import _ from 'lodash';
import { CommonStyles } from '../../constants';
import { SummaryButtonBars } from '../common';
import { ScalingMultipliers as SM } from '../../constants';
import type { QuestionWithAnswer } from '../../types/Questionnaire';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

interface DataPiece {
  x: number;
  y: number;
}

interface Categories {
  [key: string]: QuestionWithAnswer[];
}

interface props {
  infoCategoryData: (
    | string
    | Omit<QuestionWithAnswer, 'questionPresentation'>
  )[][];
  openScreen: (val: (string | QuestionWithAnswer[])[], name: string) => void;
  history?: boolean;
}

const QuestionnaireSummaryGraph = (props: props) => {
  const [data, setData] = useState<DataPiece[]>([]);
  const [labels, setLabels] = useState<string[]>([]);
  const contentArr: QuestionWithAnswer[] = props.infoCategoryData.map(
    (element) => element[1]
  ) as QuestionWithAnswer[];
  const categoryArr: Categories = _.groupBy(
    contentArr,
    (element: QuestionWithAnswer) => element.title
  );

  useEffect(() => {
    Object.values(categoryArr).forEach((element: QuestionWithAnswer[]) => {
      const index = Object.values(categoryArr).indexOf(element);
      let groupValue = 0;
      element.forEach((value: QuestionWithAnswer) => {
        groupValue += Number(value.answer);
      });
      const percentage = (groupValue / element.length) * 10;
      setData((arr: DataPiece[]) => {
        if ([...arr].length <= index)
          return [...arr, { x: index + 1, y: percentage }];
        return [...arr];
      });

      setLabels((arr: string[]) => {
        if ([...arr].length <= index)
          return [...arr, `${index + 1}. ${Object.keys(categoryArr)[index]}`];
        return [...arr];
      });
    });
  }, []);

  return (
    <>
      {data.length! > 0 && (
        <View
          style={{
            alignSelf: 'center',
            alignItems: 'center',
            width: 0.73 * CommonStyles.screenWidth * SM.widthAdjuster,
            flexDirection: 'column',
          }}
        >
          <ScrollViewWithIndicator
            style={{ width: '102.5%', paddingLeft: '1.9%' }}
          >
            {data.map((element: DataPiece, index: number) => (
              <SummaryButtonBars
                key={index}
                label={labels[index] as string}
                data={element}
                props={props}
                topic={
                  (categoryArr[labels[index]?.slice(3) ?? ''] ??
                    []) as QuestionWithAnswer[]
                }
                history={props.history}
              ></SummaryButtonBars>
            ))}
          </ScrollViewWithIndicator>
        </View>
      )}
    </>
  );
};

export default QuestionnaireSummaryGraph;
