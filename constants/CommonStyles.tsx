import { Dimensions } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';

import Colors from './Colors';

const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);
const scalableFontRatio = (screenHeight + screenWidth) / 1130;
const heighToWidthRatio = screenHeight / screenWidth;
const commonFontRatio = Math.pow(scalableFontRatio, 0.8);
const lineHeight = Math.pow(scalableFontRatio, 0.7);

const ContainerStyles: {
  container: TextStyle | ViewStyle;
  horizontalPadding: TextStyle | ViewStyle;
  safeContainer: TextStyle | ViewStyle;
  inner: TextStyle | ViewStyle;
  iconWithLabelContainer: TextStyle | ViewStyle;
  centerContainer: TextStyle | ViewStyle;
  roundWhiteContainer: TextStyle | ViewStyle;
} = {
  container: {
    flex: 1,
    paddingTop: 80 * scalableFontRatio,
    paddingHorizontal: `${5 * scalableFontRatio}%`,
    backgroundColor: Colors.white,
  },

  horizontalPadding: {
    paddingHorizontal: `${5 * scalableFontRatio}%`,
  },

  safeContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  inner: {
    flex: 1,
    padding: 20 * scalableFontRatio,
    justifyContent: 'center',
    marginTop: 30 * scalableFontRatio,
  },

  iconWithLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 0 * scalableFontRatio,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  roundWhiteContainer: {
    backgroundColor: Colors.white,
    flex: 1,
    flexDirection: 'column',
    paddingTop: '4%',
    paddingBottom: '4%',
    marginBottom: '4%',
    borderWidth: 1.5 * scalableFontRatio,
    borderRadius: 12 * scalableFontRatio,
    borderColor: Colors.lightGray,
  },
};
const ModalStyles: {
  modalBackground: TextStyle | ViewStyle;
  modalContainer: TextStyle | ViewStyle;
  closeModalButton: TextStyle | ViewStyle;
  modalDescriptionText: TextStyle | ViewStyle;
  modalText: TextStyle | ViewStyle;
  modalTitle: TextStyle | ViewStyle;
  infoModalScrollView: TextStyle | ViewStyle;
  infoModalText: TextStyle | ViewStyle;
} = {
  // Make everything around the modal darker
  modalBackground: {
    display: 'flex',
    flex: 1,
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  // Background of the modal, scales in height
  modalContainer: {
    marginTop: '20%',
    marginBottom: '20%',
    width: '80%',
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: '3%',
  },

  // For the X at top-right corner of a modal
  closeModalButton: {
    alignSelf: 'flex-end',
    // marginBottom:"-5%"
  },

  modalDescriptionText: {
    textAlign: 'center',
    fontSize: 20 * scalableFontRatio,
    marginTop: '5%',
  },

  modalText: {
    fontSize: 15 * scalableFontRatio,
    margin: 20 * scalableFontRatio,
    lineHeight: 25 * scalableFontRatio,
    marginBottom: 10 * scalableFontRatio,
    textAlign: 'center',
  },

  modalTitle: {
    fontSize: 25 * commonFontRatio,
    textAlign: 'center',
    marginLeft: 4 * scalableFontRatio,
  },

  infoModalScrollView: {
    height: '80%',
  },

  infoModalText: {
    fontSize: 20 * scalableFontRatio,
    marginTop: '5%',
  },
};
const ButtonStyles: {
  defaultButton: TextStyle | ViewStyle;
  defaultButtonText: TextStyle | ViewStyle;
  textButton: TextStyle | ViewStyle;
  plainButtonStyle: TextStyle | ViewStyle;
  buttonContainer: TextStyle | ViewStyle;
  roundButton: TextStyle | ViewStyle;
  buttonRightIcon: TextStyle | ViewStyle;
  noteButtonContainer: TextStyle | ViewStyle;
  noteButtonProperties: TextStyle | ViewStyle;
  rowOfButtons: TextStyle | ViewStyle;
} = {
  defaultButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.tintColor,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 8 * scalableFontRatio,
    paddingVertical: 8 * scalableFontRatio,
    paddingHorizontal: 10 * scalableFontRatio,
    marginBottom: 0.012 * screenHeight,
    marginTop: 0.013 * screenHeight,
    height: 40 * scalableFontRatio,
  },
  defaultButtonText: {
    fontSize: commonFontRatio * 16,
    color: Colors.white,
    textAlign: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4 * scalableFontRatio,
  },

  textButton: {
    alignItems: 'center',
    margin: 6 * scalableFontRatio,
  },
  plainButtonStyle: {
    fontSize: 20 * scalableFontRatio,
    textAlign: 'center',
    padding: 4 * scalableFontRatio,
  },

  buttonContainer: {
    // Align links to center
    alignSelf: 'center',
    marginBottom: 12 * scalableFontRatio,
  },

  roundButton: {
    flexDirection: 'row',
    color: Colors.white,
    backgroundColor: Colors.tintColorDark,
    fontSize: 18 * scalableFontRatio,
    borderRadius: 45 * scalableFontRatio,
    padding: 8 * scalableFontRatio,
    margin: 5 * scalableFontRatio,
    width: '60%',
    textAlign: 'center',
    alignSelf: 'center',
    marginBottom: 12 * scalableFontRatio,
  },

  buttonRightIcon: {
    position: 'absolute',
    right: 10 * scalableFontRatio,
    bottom: 10 * scalableFontRatio,
  },

  noteButtonContainer: {
    marginBottom: 12 * scalableFontRatio,
  },
  noteButtonProperties: {
    color: Colors.white,
    fontSize: 16 * scalableFontRatio,
    backgroundColor: Colors.tintColor,
    borderRadius: 45 * scalableFontRatio,
    padding: 5 * scalableFontRatio,
    width: '45%',
    textAlign: 'center',
  },

  rowOfButtons: {
    flexDirection: 'row',
    margin: '5%',
    justifyContent: 'space-between',
  },
};
const TitleStyles: {
  titleLayout: ViewStyle | TextStyle;
  titleText: ViewStyle | TextStyle;
  smallTitleText: ViewStyle | TextStyle;
  smallerTitleText: ViewStyle | TextStyle;
  pageTitle: ViewStyle | TextStyle;
  aboutPageText: ViewStyle | TextStyle;
  username: ViewStyle | TextStyle;
  miniCenteredText: ViewStyle | TextStyle;
  errorMessage: ViewStyle | TextStyle;
} = {
  titleLayout: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginBottom: 4 * scalableFontRatio,
  },

  titleText: {
    fontSize: 25 * scalableFontRatio,
    textAlign: 'center',
  },

  smallTitleText: {
    fontSize: 26 * scalableFontRatio,
    textAlign: 'center',
  },

  smallerTitleText: {
    fontSize: 24 * scalableFontRatio,
    textAlign: 'center',
  },

  pageTitle: {
    fontSize: 35 * scalableFontRatio,
    textAlign: 'center',
    marginBottom: 30 * scalableFontRatio,
  },

  aboutPageText: {
    fontSize: 20 * scalableFontRatio,
    textAlign: 'center',
  },

  username: {
    textAlign: 'center',
    color: Colors.black,
    fontSize: 24 * scalableFontRatio,
    padding: 6 * scalableFontRatio,
  },

  miniCenteredText: {
    textAlign: 'center',
    fontSize: 12 * scalableFontRatio,
    marginTop: -10 * scalableFontRatio,
  },

  errorMessage: {
    fontSize: 14 * scalableFontRatio,
    color: Colors.red,
    textAlign: 'center',
    marginBottom: 8 * scalableFontRatio,
  },
};
const ScrollViewIndicatorStyles: {
  scrollCircleIndicator: TextStyle | ViewStyle;
  scrollCircleIndicatorMask: TextStyle | ViewStyle;
  iconAreaStyle: TextStyle | ViewStyle;
} = {
  scrollCircleIndicator: {
    height: 30 * scalableFontRatio,
    width: 30 * scalableFontRatio,
    borderRadius: 15 * scalableFontRatio,
    top: '90%',
    overflow: 'hidden',
  },
  scrollCircleIndicatorMask: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    zIndex: 10,
  },
  iconAreaStyle: {
    height: '100%',
    width: '100%',
    alignSelf: 'center',
    top: screenHeight * 0.002,
  },
};
const InputStyles: {
  inputTitle: TextStyle | ViewStyle;
  inputContainer: TextStyle | ViewStyle;
  inputText: TextStyle | ViewStyle;
  readonly stretchingInputContainer: TextStyle | ViewStyle;
} = {
  inputTitle: {
    fontSize: 18 * scalableFontRatio,
    color: Colors.tintColorDark,
    marginLeft: '5%',
    marginBottom: 2 * scalableFontRatio,
  },
  inputContainer: {
    height: 40 * scalableFontRatio,
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderColor: Colors.lightGray,
    borderWidth: 1.5 * scalableFontRatio,
    borderRadius: 3 * scalableFontRatio,
    paddingHorizontal: 10 * scalableFontRatio,
    paddingVertical: 8 * scalableFontRatio,
  },
  inputText: {
    paddingLeft: 8 * scalableFontRatio,
    fontSize: 14 * scalableFontRatio,
    color: Colors.black,
  },

  get stretchingInputContainer() {
    return {
      ...this.inputContainer,
      height: undefined,
    };
  },
};

const all: {
  iconAreaStyle: ViewStyle;
  scrollCircleIndicatorMask: ViewStyle;
  scrollCircleIndicator: ViewStyle;
  scalableFontRatio: number;
  commonFontRatio: number;
  heighToWidthRatio: number;
  lineHeight: number;
  screenHeight: number;
  screenWidth: number;
  inputText: TextStyle | ViewStyle;
  inputTitle: TextStyle | ViewStyle;
  inputContainer: TextStyle | ViewStyle;
  errorMessage: TextStyle | ViewStyle;
  miniCenteredText: TextStyle | ViewStyle;
  username: TextStyle | ViewStyle;
  aboutPageText: TextStyle | ViewStyle;
  pageTitle: TextStyle | ViewStyle;
  smallerTitleText: TextStyle | ViewStyle;
  smallTitleText: TextStyle | ViewStyle;
  titleText: TextStyle | ViewStyle;
  titleLayout: TextStyle | ViewStyle;
  defaultButton: TextStyle | ViewStyle;
  defaultButtonText: TextStyle | ViewStyle;
  textButton: TextStyle | ViewStyle;
  plainButtonStyle: TextStyle | ViewStyle;
  buttonContainer: TextStyle | ViewStyle;
  roundButton: TextStyle | ViewStyle;
  buttonRightIcon: TextStyle | ViewStyle;
  noteButtonContainer: TextStyle | ViewStyle;
  noteButtonProperties: TextStyle | ViewStyle;
  rowOfButtons: TextStyle | ViewStyle;
  infoModalText: TextStyle | ViewStyle;
  infoModalScrollView: TextStyle | ViewStyle;
  modalTitle: TextStyle | ViewStyle;
  modalText: TextStyle | ViewStyle;
  modalDescriptionText: TextStyle | ViewStyle;
  closeModalButton: TextStyle | ViewStyle;
  modalContainer: TextStyle | ViewStyle;
  modalBackground: TextStyle | ViewStyle;
  roundWhiteContainer: TextStyle | ViewStyle;
  centerContainer: TextStyle | ViewStyle;
  iconWithLabelContainer: TextStyle | ViewStyle;
  inner: TextStyle | ViewStyle;
  safeContainer: TextStyle | ViewStyle;
  horizontalPadding: TextStyle | ViewStyle;
  container: TextStyle | ViewStyle;
} = {
  ...ContainerStyles,
  ...TitleStyles,
  ...ButtonStyles,
  ...ScrollViewIndicatorStyles,
  ...ModalStyles,
  ...InputStyles,
  scalableFontRatio,
  commonFontRatio,
  lineHeight,
  screenHeight,
  screenWidth,
  heighToWidthRatio,
};

export default all;
