/* Logo on the top-right corner. Takes 'icon'-key as parameter 
  to decide which icon to display.
  Pass true as hideText parameter to use only the logo */

import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { Colors, CommonStyles } from '../../constants';

interface props {
  icon: keyof typeof icons;
  hideText?: boolean;
  button?: boolean;
}

const surveyIcon = require('../../assets/images/icons/survey.png');
const mainIcon = require('../../assets/images/page-logo-2.png');
const databankIcon = require('../../assets/images/icons/databank.png');
const planIcon = require('../../assets/images/icons/plan.png');
const calendarIcon = require('../../assets/images/icons/calendar.png');
const exerciseIcon = require('../../assets/images/icons/quiz.png');
const profileIcon = require('../../assets/images/icons/profile.png');
const healthIcon = require('../../assets/images/icons/health.png');
const mentalityIcon = require('../../assets/images/icons/mentality.png');
const everydaycontrolIcon = require('../../assets/images/icons/everydaycontrol.png');
const financeIcon = require('../../assets/images/icons/finance.png');
const performanceIcon = require('../../assets/images/icons/performance.png');
const socialIcon = require('../../assets/images/icons/social.png');

const icons = {
  survey: surveyIcon,
  main: mainIcon,
  databank: databankIcon,
  plan: planIcon,
  calendar: calendarIcon,
  exercise: exerciseIcon,
  profile: profileIcon,
  health: healthIcon,
  mentality: mentalityIcon,
  everydaycontrol: everydaycontrolIcon,
  finance: financeIcon,
  performance: performanceIcon,
  social: socialIcon,
};

export default function LogoCommon({
  icon,
  hideText = true,
  button = false,
}: props) {
  return !button ? (
    <View style={styles.headerIconWrapperStyle}>
      <View style={{ flex: 1, width: '90%', justifyContent: 'flex-end' }}>
        <ImageBackground
          source={icons[icon]}
          style={styles.IconAreaStyle}
          imageStyle={{ resizeMode: 'contain' }}
        />
      </View>
      <View style={{ flex: 0.5, width: '52%' }}>
        <Text
          adjustsFontSizeToFit
          numberOfLines={1}
          style={styles.headerLogoTextStyle}
        >
          {`${hideText ? '' : 'OmaToimari'}`}
        </Text>
      </View>
    </View>
  ) : (
    <ImageBackground
      source={icons[icon]}
      style={styles.IconAreaStyle}
      imageStyle={{ resizeMode: 'contain' }}
    />
  );
}

const styles = StyleSheet.create({
  headerIconWrapperStyle: {
    height: CommonStyles.screenHeight * 0.15, // Adjusts the size of the picture in headers
    width: CommonStyles.screenHeight * 0.15,
    alignItems: 'center',
  },
  headerLogoTextStyle: {
    color: Colors.mainIconText,
    fontWeight: 'bold',
    alignSelf: 'center',
    fontSize: 10 * CommonStyles.commonFontRatio,
    top: '-2%',
  },
  IconAreaStyle: {
    height: '81%', // Adjusts the size of the picture in buttons and headers
    width: '100%',
    alignSelf: 'center',
    bottom: '-13%',
  },
});
