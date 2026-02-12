/* Main menu for databank, displays a button for each category */
import React, { useEffect, type JSX } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet } from 'react-native';
import {
  CommonStyles,
  Colors,
  ScalingMultipliers as SM,
} from '../../constants';
import { LoadingOrScreen, LogoCommon } from '../../components/common';
import ShadedButtonSquare from '../../components/common/ShadedButtonSquare';
import DatabankCardStore from '../../stores/DatabankCardStore';
import Toast from 'react-native-root-toast';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

interface Props {
  icon: any;
  category: string;
  text: any;
}

const DatabankMainScreen = (): JSX.Element => {
  async function loadingFunction() {
    try {
      await DatabankCardStore.getDatabankCards();
    } catch (error) {
      console.log(`Error loading databank data: ${error}`);
      Toast.show('Tietopankin tietoja ei voitu hakea', {
        position: Toast.positions.CENTER,
      });
      navigation.navigate('MainMenuScreen');
    }
  }

  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  /* Header logo */
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'databank'} />,
    });
  }, []);

  /** Contains the button and navigates to the screen given as a parameter */
  const DatabankNavigator: React.FC<Props> = ({ icon, category, text }) => {
    return (
      <ShadedButtonSquare
        icon={icon}
        onPress={() => {
          navigation.navigate('DatabankSingleScreen', { category: category });
        }}
        text={text}
      />
    );
  };

  return (
    <LoadingOrScreen startAsync={() => loadingFunction()}>
      <View style={{ flex: 1, flexDirection: 'column' }}>
        <View style={{ flex: 0.25 }}></View>
        <View style={{ flex: 0.4, justifyContent: 'flex-end' }}>
          <Text
            maxFontSizeMultiplier={1}
            minimumFontScale={1}
            style={styles.TitleTextStyle}
          >
            Tietopankki
          </Text>
        </View>
        <View style={{ flex: 1.95, justifyContent: 'space-around' }}>
          <View style={styles.rowOfMenuItemsStyle}>
            <DatabankNavigator
              icon="health"
              category={'Fyysinen terveys'}
              text={'Fyysinen\nterveys'}
            />
            <DatabankNavigator
              icon="mentality"
              category={'Henkinen hyvinvointi'}
              text={'Henkinen\nhyvinvointi'}
            />
          </View>
          <View style={styles.rowOfMenuItemsStyle}>
            <DatabankNavigator
              icon="everydaycontrol"
              category={'Arjenhallinta'}
              text={'Arjenhallinta'}
            />
            <DatabankNavigator
              icon="finance"
              category={'Talous ja palvelut'}
              text={'Talous ja\npalvelut'}
            />
          </View>
          <View style={styles.rowOfMenuItemsStyle}>
            <DatabankNavigator
              icon="performance"
              category={'Suoriutuminen'}
              text={'Suoriutuminen'}
            />
            <DatabankNavigator
              icon="social"
              category={'Sosiaaliset suhteet'}
              text={'Sosiaaliset\nsuhteet'}
            />
          </View>
        </View>
        <View style={{ flex: 0.1 }}></View>
      </View>
    </LoadingOrScreen>
  );
};
const styles = StyleSheet.create({
  TitleTextStyle: {
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 26 * CommonStyles.commonFontRatio,
    paddingBottom: 23 * CommonStyles.lineHeight,
    color: Colors.summaryCyanText,
  },
  rowOfMenuItemsStyle: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SM.homeQuizDatabankButtonBadding,
  },
});

export default DatabankMainScreen;
