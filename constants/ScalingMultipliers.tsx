import { Dimensions } from 'react-native';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);
const heighToWidthRatio = screenHeight / screenWidth;

// ------------------------------------------------------------------------------------
// --------------------- Home screen --------------------------------------------------
// ------------------------------------------------------------------------------------

/** Adjusts the horizontal space between buttons */
const getHomeQuizDatabankButtonBadding = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return screenWidth * 0.03;
    case ratio >= 2.1 && ratio < 2.25:
      return screenWidth * 0.05;
    case ratio >= 1.9 && ratio < 2.1:
      return screenWidth * 0.065;
    case ratio >= 1.778 && ratio < 1.9:
      return screenWidth * 0.11;
    case ratio >= 1.7 && ratio < 1.778:
      return screenWidth * 0.11;
    case ratio >= 1.55 && ratio < 1.7:
      return screenWidth * 0.13;
    case ratio >= 1.45 && ratio < 1.55:
      return screenWidth * 0.15;
    case ratio >= 1.3 && ratio < 1.45:
      return screenWidth * 0.17;
    case ratio >= 1.2 && ratio < 1.3:
      return screenWidth * 0.2;
    case ratio >= 1 && ratio < 1.2:
      return screenWidth * 0.24;
    default:
      return screenWidth * 0.065;
  }
};
const homeQuizDatabankButtonBadding = Number(
  getHomeQuizDatabankButtonBadding(heighToWidthRatio)
);

// ------------------------------------------------------------------------------------
// ------------------ Summary main screen --------------------------------------------------
// ------------------------------------------------------------------------------------

/** Used with screenWidth and additional multiplier between 0-1 to keep layout structure constant.  */
const getWidthAdjuster = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return 1.07;
    case ratio >= 2.1 && ratio < 2.25:
      return 1;
    case ratio >= 1.9 && ratio < 2.1:
      return 1;
    case ratio >= 1.778 && ratio < 1.9:
      return 1;
    case ratio >= 1.7 && ratio < 1.778:
      return 0.92;
    case ratio >= 1.55 && ratio < 1.7:
      return 0.91;
    case ratio >= 1.45 && ratio < 1.55:
      return 0.86;
    case ratio >= 1.3 && ratio < 1.45:
      return 0.85;
    case ratio >= 1.2 && ratio < 1.3:
      return 0.8;
    case ratio >= 1 && ratio < 1.2:
      return 0.75;
    default:
      return 1;
  }
};
const widthAdjuster = Number(getWidthAdjuster(heighToWidthRatio));

// ------------------------------------------------------------------------------------
// ------------------ Plan screen --------------------------------------------------
// ------------------------------------------------------------------------------------

/** General modifier for plan screen.  */
const getPlanGeneralModifier = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return 0.9;
    case ratio >= 2.1 && ratio < 2.25:
      return 1;
    case ratio >= 1.9 && ratio < 2.1:
      return 1;
    case ratio >= 1.778 && ratio < 1.9:
      return 0.8;
    case ratio >= 1.7 && ratio < 1.778:
      return 0.9;
    case ratio >= 1.55 && ratio < 1.7:
      return 0.8;
    case ratio >= 1.45 && ratio < 1.55:
      return 0.8;
    case ratio >= 1.3 && ratio < 1.45:
      return 0.8;
    case ratio >= 1.2 && ratio < 1.3:
      return 0.7;
    case ratio >= 1 && ratio < 1.2:
      return 0.75;
    default:
      return 0;
  }
};
const planGenMod = Number(getPlanGeneralModifier(heighToWidthRatio));

/** Adjusts plans positions based on how many plans the user has.  */
const getPlanLengthBasedPos = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return 25;
    case ratio >= 2.1 && ratio < 2.25:
      return 40;
    case ratio >= 1.9 && ratio < 2.1:
      return 40;
    case ratio >= 1.778 && ratio < 1.9:
      return 5;
    case ratio >= 1.7 && ratio < 1.778:
      return 10;
    case ratio >= 1.55 && ratio < 1.7:
      return 10;
    case ratio >= 1.45 && ratio < 1.55:
      return 15;
    case ratio >= 1.3 && ratio < 1.45:
      return 15;
    case ratio >= 1.2 && ratio < 1.3:
      return 10;
    case ratio >= 1 && ratio < 1.2:
      return 10;
    default:
      return 0;
  }
};
const planLengthBasedPos = Number(getPlanLengthBasedPos(heighToWidthRatio));

/** Adjusts plans positions based on how many plans the user has. This   */
const getPlanBoxPositions = (plansAmount: number): number => {
  switch (true) {
    case plansAmount == 1:
      return 0;
    case plansAmount == 2:
      return planLengthBasedPos / 2;
    case plansAmount == 3:
      return planLengthBasedPos;
    default:
      return 0;
  }
};

// ------------------------------------------------------------------------------------
// ------------------ Survey Single-/history graphs -----------------------------------
// ------------------------------------------------------------------------------------

/** Adjusts the height of the victory chart. */
const getSurvHistoryChartHeight = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return 0.82;
    case ratio >= 2.1 && ratio < 2.25:
      return 0.84;
    case ratio >= 1.9 && ratio < 2.1:
      return 0.82;
    case ratio >= 1.778 && ratio < 1.9:
      return 0.82;
    case ratio >= 1.7 && ratio < 1.778:
      return 0.82;
    case ratio >= 1.55 && ratio < 1.7:
      return 0.8;
    case ratio >= 1.45 && ratio < 1.55:
      return 0.79;
    case ratio >= 1.3 && ratio < 1.45:
      return 0.82;
    case ratio >= 1.2 && ratio < 1.3:
      return 0.71;
    case ratio >= 1 && ratio < 1.2:
      return 0.75;
    default:
      return 0.82;
  }
};
const survHistoryChartHeight = Number(
  getSurvHistoryChartHeight(heighToWidthRatio)
);

/** Adjusts the width of the victory chart. */
const getSurvHistoryChartWidth = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return 0.95;
    case ratio >= 2.1 && ratio < 2.25:
      return 0.95;
    case ratio >= 1.9 && ratio < 2.1:
      return 0.95;
    case ratio >= 1.778 && ratio < 1.9:
      return 0.95;
    case ratio >= 1.7 && ratio < 1.778:
      return 0.95;
    case ratio >= 1.55 && ratio < 1.7:
      return 0.93;
    case ratio >= 1.45 && ratio < 1.55:
      return 0.92;
    case ratio >= 1.3 && ratio < 1.45:
      return 0.95;
    case ratio >= 1.2 && ratio < 1.3:
      return 0.84;
    case ratio >= 1 && ratio < 1.2:
      return 0.88;
    default:
      return 0.95;
  }
};
const survHistoryChartWidth = Number(
  getSurvHistoryChartWidth(heighToWidthRatio)
);

/** Adjusts the horizontal position of the text below chart */
const getSurvHistoryTextPosition = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return '10%';
    case ratio >= 2.1 && ratio < 2.25:
      return '12%';
    case ratio >= 1.9 && ratio < 2.1:
      return '12.5%';
    case ratio >= 1.778 && ratio < 1.9:
      return '14%';
    case ratio >= 1.7 && ratio < 1.778:
      return '13%';
    case ratio >= 1.55 && ratio < 1.7:
      return '14%';
    case ratio >= 1.45 && ratio < 1.55:
      return '15%';
    case ratio >= 1.3 && ratio < 1.45:
      return '13%';
    case ratio >= 1.2 && ratio < 1.3:
      return '21%';
    case ratio >= 1 && ratio < 1.2:
      return '20%';
    default:
      return '13%';
  }
};
const survHistoryTextPosition = String(
  getSurvHistoryTextPosition(heighToWidthRatio)
);

/** Adjusts the space between chart and the text below it */
const getSurvHistoryChartTextSpacing = (ratio: number) => {
  switch (true) {
    case ratio >= 2.25 && ratio <= 3.1:
      return '9%';
    case ratio >= 2.1 && ratio < 2.25:
      return '8%';
    case ratio >= 1.9 && ratio < 2.1:
      return '7%';
    case ratio >= 1.778 && ratio < 1.9:
      return '6%';
    case ratio >= 1.7 && ratio < 1.778:
      return '6%';
    case ratio >= 1.55 && ratio < 1.7:
      return '5%';
    case ratio >= 1.45 && ratio < 1.55:
      return '5%';
    case ratio >= 1.3 && ratio < 1.45:
      return '6%';
    case ratio >= 1.2 && ratio < 1.3:
      return '4%';
    case ratio >= 1 && ratio < 1.2:
      return '5%';
    default:
      return '7%';
  }
};
const survHistoryChartTextSpacing = String(
  getSurvHistoryChartTextSpacing(heighToWidthRatio)
);

export default {
  screenHeight,
  screenWidth,
  homeQuizDatabankButtonBadding,
  widthAdjuster,
  planGenMod,
  planLengthBasedPos,
  getPlanBoxPositions,
  survHistoryChartHeight,
  survHistoryChartWidth,
  survHistoryTextPosition,
  survHistoryChartTextSpacing,
};
