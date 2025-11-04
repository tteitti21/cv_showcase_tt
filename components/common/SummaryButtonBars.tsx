/* Bars in a summary screen */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Shadow } from 'react-native-shadow-2';
import { CommonStyles, Colors } from '../../constants';
import { ScalingMultipliers as SM } from '../../constants';

interface QuestionWithAnswer {
  answer: number;
  createdAt: string;
  id: number;
  question: string;
  questionPresentation: string;
  title: string;
  updatedAt: string;
}

interface props {
  label: string;
  data: {
    x: number;
    y: number;
  };
  props: {
    openScreen: (
      categoryData: (string | QuestionWithAnswer[])[],
      key: string
    ) => void;
  };
  topic: QuestionWithAnswer[];
}

/** Returns and draws a horizontal bar with a single topics summary data inside it based
 * on the given index. When the bar is pressed it redirects to a detailed view of the topic.
 */
export default function SummaryButtonBars({
  label,
  data,
  props,
  topic,
}: props) {
  /* Used by the bars in graph to change screen and pass correct data to it */
  const viewDetails = () => {
    const key = topic[0].title;
    props.openScreen([key, topic], key);
  };

  return (
    <Shadow
      distance={2}
      offset={[2, 1]}
      startColor={'#999999'}
      containerStyle={{
        marginVertical: CommonStyles.heighToWidthRatio > 1.4 ? '2.5%' : '1.5%',
      }}
      style={{
        borderRadius: 6,
        borderBottomEndRadius: 3,
        borderBottomStartRadius: 9,
      }}
    >
      <TouchableOpacity activeOpacity={0.7} onPress={viewDetails}>
        <View style={{ ...styles.outerBar }}>
          <View
            style={{
              ...styles.innerBar,
              width: `${data.y.toString()}%`,
              backgroundColor: Colors.purpeSummaryBars,
            }}
          >
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              numberOfLines={1}
              adjustsFontSizeToFit
              style={{ ...styles.fontStyle }}
            >
              {label}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Shadow>
  );
}

const styles = StyleSheet.create({
  outerBar: {
    width: 0.72 * CommonStyles.screenWidth * SM.widthAdjuster,
    height: 32 * Number(CommonStyles.scalableFontRatio) * SM.widthAdjuster,
    alignSelf: 'center',
    backgroundColor: Colors.summaryGridBackground,
    borderRadius: 4,
    position: 'relative',
  },
  innerBar: {
    display: 'flex',
    flex: 1,
    borderRadius: 3,
    backgroundColor: Colors.terraCotta,
    justifyContent: 'center',
  },
  fontStyle: {
    alignItems: 'center',
    fontSize: 14 * CommonStyles.commonFontRatio,
    letterSpacing: CommonStyles.scalableFontRatio > 1 ? -0 : -0.5,
    width: 0.7 * CommonStyles.screenWidth * SM.widthAdjuster,
    position: 'absolute',
    paddingLeft: '5%',
  },
});
