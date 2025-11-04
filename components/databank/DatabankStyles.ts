/* Common styles for databank contents */
import { StyleSheet, Dimensions } from 'react-native';
import { ScalingMultipliers as SM } from '../../constants';
const { width } = Dimensions.get('window');
import { CommonStyles, Colors } from '../../constants';

const borderColor = '#8B85A7';

const databankStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: borderColor,
    borderWidth: 4 * CommonStyles.scalableFontRatio,
    width: width * 0.8,
    marginVertical: CommonStyles.screenHeight * 0.015,
    marginHorizontal: width * 0.0253,
    aspectRatio: (11.3 * (1 / CommonStyles.heighToWidthRatio)) / 7,
    // Modify 11.3 (first multiplier) to change card height.
    borderRadius: 15 * CommonStyles.scalableFontRatio,
  },
  cardFirst: {
    marginLeft: CommonStyles.screenWidth * 0.06,
  },
  cardLast: {
    marginRight: CommonStyles.screenWidth * 0.06,
  },
  cardContent: {
    backgroundColor: 'transparent',
    paddingHorizontal: '6%',
    justifyContent: 'center',
    flex: 1,
  },
  cardHeader: {
    backgroundColor: 'transparent',
    fontSize: 17.65 * CommonStyles.commonFontRatio,
    paddingBottom: '5%',
    color: '#6D66A3',
    textAlign: 'center',
  },
  cardText: {
    backgroundColor: 'transparent',
    fontSize: 13 * CommonStyles.commonFontRatio,
    lineHeight: 20 * CommonStyles.lineHeight,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  titleTextStyle: {
    textAlign: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
    color: Colors.summaryCyanText,
    top: 30 * Math.sqrt(CommonStyles.heighToWidthRatio),
  },
  topPattern: {
    top: -1,
    backgroundColor: borderColor,
    borderColor: borderColor,
    borderTopStartRadius: 15,
    borderTopEndRadius: 15,
    width: '101%',
    height: 45 * Math.sqrt(CommonStyles.scalableFontRatio),
    alignSelf: 'center',
  },
  bottomPattern: {
    bottom: -1,
    backgroundColor: borderColor,
    borderColor: borderColor,
    borderBottomStartRadius: 10,
    borderBottomEndRadius: 10,
    width: '101%',
    height: 45 * Math.sqrt(CommonStyles.scalableFontRatio),
    alignSelf: 'center',
  },
  imageBackgroundTop: {
    height: 40 * Math.sqrt(CommonStyles.scalableFontRatio),
    backgroundColor: borderColor,
    borderColor: borderColor,
    borderTopStartRadius: 9,
    borderTopEndRadius: 9,
  },
  imageBackgroundBottom: {
    height: 40 * Math.sqrt(CommonStyles.scalableFontRatio),
    backgroundColor: borderColor,
    borderColor: borderColor,
  },
});

export default databankStyles;
