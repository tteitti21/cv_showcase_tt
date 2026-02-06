import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryTheme,
} from 'victory-native';
import {
  Colors,
  CommonStyles,
  ScalingMultipliers as SM,
} from '../../constants';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import type { QuestionWithAnswer } from '../../types/Questionnaire';

interface DataPiece {
  x: number;
  y: number;
  label?: string | undefined;
}

interface props {
  infoCategoryData: QuestionWithAnswer;
}

type dataArr = [number, string][];

/** During survey summary, when clicking details about a topic
  this component renders history graphs below the graph of
  the current survey. */
const QuestionnaireHistoryGraph = (props: props) => {
  // initial state for first render, removed after actual data is fetched
  const [data, setData] = useState<DataPiece[]>([
    {
      x: 0,
      y: 0,
      label: undefined,
    },
  ]);

  const dataArr = QuestionnaireStore.savedData
    .find((e) => e.questionId === props.infoCategoryData.id)
    ?.answers?.slice(-5)
    ?.map((element: any) => [
      Number(element.answer),
      element.createdAt,
    ]) as dataArr;

  // Set the questionnaire answers into correct data format for the graphs
  useEffect(() => {
    if (data.length === 1) {
      const fetchedData = dataArr?.map((element, index) => {
        return {
          x: index + 1,
          y: Number(element[0]),
          label: dateForLabel(element[1]),
        };
      });
      if (fetchedData) setData([...fetchedData, ...data]);
    }
  }, []);

  /** Returns month.day.year for bars label */
  const dateForLabel = (date: string): string => {
    const dateObj = new Date(date);
    return `${dateObj.getDate()}.${dateObj.getMonth() + 1}.${dateObj.getFullYear()}`;
  };

  if (data[0].label !== undefined) {
    return (
      <View style={style.chartContainer}>
        <Text style={style.textStyle}>
          HISTORIA: {props.infoCategoryData.question}
        </Text>
        <VictoryChart
          style={{ background: { fill: Colors.summaryGridBackground } }}
          maxDomain={{ y: 12, x: data.length }}
          theme={VictoryTheme.material}
          width={
            365 *
            Number(CommonStyles.scalableFontRatio) *
            SM.survHistoryChartWidth
          }
          height={
            365 *
              Number(CommonStyles.scalableFontRatio) *
              SM.survHistoryChartHeight +
            150
          }
          padding={{ bottom: 150, left: 40, right: 40 }}
        >
          <VictoryAxis
            tickValues={[2, 4, 6, 8, 10]}
            dependentAxis
            style={{
              axis: { stroke: 'none' },
              grid: {
                stroke: Colors.white,
                strokeDasharray: 'none',
                strokeWidth: 4,
              },
              ticks: { stroke: 'none', padding: 0 },
              tickLabels: { fontSize: 12.5 * CommonStyles.commonFontRatio },
            }}
          />
          <VictoryAxis
            tickValues={[...Array(dataArr.length)].map((e, i) => i + 1)}
            tickFormat={data.map((data) => data.label)}
            style={{
              axis: { stroke: 'none' },
              grid: {
                stroke: 'transparent',
              },
              ticks: { stroke: 'none', padding: -2 },
              tickLabels: {
                angle: 60,
                verticalAnchor: 'middle',
                textAnchor: 'start',
                fontSize: 13.5 * CommonStyles.commonFontRatio,
                fontWeight: 'normal',
              },
            }}
          />
          <VictoryBar
            data={data}
            style={{
              labels: { fill: 'none' },
              data: {
                fill: Colors.summaryHistoryBar,
              },
            }}
            barRatio={0.7}
            cornerRadius={{ top: 3 }}
          />
        </VictoryChart>
      </View>
    );
  }
  // If historydata has not been fetched/found, won't display historycharts.
  return <></>;
};

const style = StyleSheet.create({
  chartContainer: {
    alignItems: 'center',
  },
  textStyle: {
    fontSize: 16 * CommonStyles.commonFontRatio,
    paddingBottom: 15 * CommonStyles.scalableFontRatio,
    textAlign: 'center',
    marginTop: '10%',
    marginLeft: '10%',
    marginRight: '10%',
  },
});

export default QuestionnaireHistoryGraph;
