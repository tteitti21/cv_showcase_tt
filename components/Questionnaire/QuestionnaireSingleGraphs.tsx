import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryLabel,
  VictoryTheme,
} from 'victory-native';
import {
  CommonStyles,
  Colors,
  ScalingMultipliers as SM,
} from '../../constants';
import QuestionnaireHistoryGraph from './QuestionnaireHistoryGraph';
import type { QuestionWithAnswer } from '../../types/Questionnaire';

interface DataPiece {
  x: number;
  y: number;
  label?: number;
}

const QuestionnaireSingleGraphs = (props: any) => {
  const [data, setData] = useState<DataPiece[]>([{ x: 0, y: 0 }]);
  const dataArr = props.infoCategoryData[1].map(
    (element: QuestionWithAnswer) => element.answer
  );
  const adjuster =
    ((365 * Number(CommonStyles.scalableFontRatio)) / 11.982915) *
    SM.survHistoryChartHeight;

  // index + 2 is used to make 'filler' datapoint that tightens spacing. Default is index + 1
  useEffect(() => {
    if (data.length === 1) {
      dataArr.forEach((element: number, index: number) => {
        setData((arr) => [
          { x: index + 2, y: element, label: index + 1 },
          ...arr,
        ]);
      });
    }
  }, []);

  return (
    <>
      {data.length > 1 && (
        <View style={style.chartContainer}>
          {/* this VictoryChart is the background of the progressbar summary */}
          <VictoryChart
            style={{ background: { fill: Colors.summaryGridBackground } }}
            domain={{
              y: [0, 12],
              x: [0.7, data.length + 1.3],
              /* x: start/end -values are used to adjust spacing between bars */
            }}
            theme={VictoryTheme.material}
            width={
              365 *
              Number(CommonStyles.scalableFontRatio) *
              SM.survHistoryChartWidth
            }
            height={
              365 *
              Number(CommonStyles.scalableFontRatio) *
              SM.survHistoryChartHeight
            }
            padding={{ left: 40, right: 40 }}
          >
            {/* this is horizontal line axis */}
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
                ticks: { stroke: 'transparent', padding: 0 },
                tickLabels: { fontSize: 12.5 * CommonStyles.commonFontRatio },
              }}
            />
            <VictoryBar
              labelComponent={
                <VictoryLabel
                  dy={({ datum }) =>
                    datum.y === 1
                      ? datum.y * adjuster - 0.2 * adjuster
                      : datum.y * adjuster - 0.35 * adjuster
                  }
                />
              }
              barRatio={0.7}
              style={{
                labels: {
                  fill: 'white',
                  fontSize: 18 * CommonStyles.commonFontRatio,
                },
                data: {
                  fill: Colors.purpleDark,
                },
              }}
              data={data}
              cornerRadius={{ top: 3 }}
            />
          </VictoryChart>

          <View style={style.textContainer}>
            {props.infoCategoryData[1].map(
              (element: QuestionWithAnswer, index: number) => {
                return (
                  <View key={index} style={{ flexDirection: 'row' }}>
                    <Text style={style.textStyle}>{` ${index + 1}.`}</Text>
                    <Text style={style.textStyle} key={index}>
                      {`${element.question}`}
                    </Text>
                  </View>
                );
              }
            )}
          </View>

          {props.infoCategoryData[1].map(
            (element: QuestionWithAnswer, index: number) => (
              <View style={{ borderTopWidth: 1 }} key={index}>
                <QuestionnaireHistoryGraph infoCategoryData={element} />
              </View>
            )
          )}
        </View>
      )}
    </>
  );
};

const style = StyleSheet.create({
  chartContainer: {
    alignSelf: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignSelf: 'baseline',
    marginTop: SM.survHistoryChartTextSpacing,
    marginBottom: '10%',
    marginLeft: SM.survHistoryTextPosition,
    marginRight: SM.survHistoryTextPosition,
  },
  textStyle: {
    padding: 2.5,
    fontSize: 13.5 * CommonStyles.commonFontRatio,
  },
});

export default QuestionnaireSingleGraphs;
