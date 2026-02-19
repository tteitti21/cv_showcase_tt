import React, { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Colors, ScalingMultipliers as SM } from '../../constants';
import { LogoCommon } from '../../components/common';
import ShadedButtonSquare from '../../components/common/ShadedButtonSquare';
import { NavigationContext } from '../../navigation/NavigationContext';
import AuthStore from '../../stores/AuthStore';
import NotificationStore from '../../stores/NotificationStore';
import { TouchableOpacity } from 'react-native-gesture-handler';
import type { StackParamList } from '../../types/Navigation';
import type { StackNavigationProp } from '@react-navigation/stack';

interface Props {
  icon: any;
  route: string;
  text: any;
  numberofLines?: number;
}

const MainMenuScreen = () => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();
  const navContext = React.useContext(NavigationContext);

  /** Is only called when this screen becomes active */
  useFocusEffect(
    React.useCallback(() => {
      navContext?.setAtHome(true);
      return () => {
        navContext?.setAtHome(false);
      };
    }, [])
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          extraButtonProps={{ rippleColor: Colors.white, exclusive: true }}
          onPress={() =>
            navigation.navigate('AppInfo', { exit: true, firstShow: false })
          }
        >
          <LogoCommon icon={'main'} hideText={false} />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  React.useEffect(() => {
    AuthStore.getUserData();
    if (NotificationStore.reRouteData) {
      return;
    }
  }, [NotificationStore.reRouteData]);

  /** Contains the button and navigates to the screen given as a parameter 
   Additionally activates bottomTabNavigator-buttons by changing a trigger.*/
  const HomeNavigator: React.FC<Props> = ({
    icon,
    route,
    text,
    numberofLines = 2,
  }) => {
    return (
      <ShadedButtonSquare
        icon={icon}
        onPress={() => {
          navigation.navigate(route as any);
        }}
        text={text}
        numberOfLines={numberofLines}
      />
    );
  };

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.58 }}></View>
      <View style={{ flex: 2.2, justifyContent: 'space-around' }}>
        <View style={styles.rowOfMenuItemsStyle}>
          <HomeNavigator
            icon={'profile'}
            route={'ProfileScreen'}
            text={'Profiili'}
          />
          <HomeNavigator
            icon={'survey'}
            route={'MainQuestionnaireScreen'}
            text={'Kartoitus'}
          />
        </View>
        <View style={styles.rowOfMenuItemsStyle}>
          <HomeNavigator
            icon={'plan'}
            route={'PlanMainScreen'}
            text={'Suunnitelma'}
          />
          <HomeNavigator
            icon={'calendar'}
            route={'CalendarWeekScreen'}
            text={'Harjoituskalenteri'}
            numberofLines={1}
          />
        </View>
        <View style={styles.rowOfMenuItemsStyle}>
          <HomeNavigator
            icon={'exercise'}
            route={'QuizMainScreen'}
            text={'Tietovisa'}
          />
          <HomeNavigator
            icon={'databank'}
            route={'DatabankMainScreen'}
            text={'Tietopankki'}
          />
        </View>
      </View>
      <View style={{ flex: 0.27 }}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  rowOfMenuItemsStyle: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SM.homeQuizDatabankButtonBadding,
  },
});

export default MainMenuScreen;
