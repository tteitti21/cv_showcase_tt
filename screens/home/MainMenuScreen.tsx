// Fronpage of the app with menu
import React, { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { observer } from 'mobx-react-lite';
import { Colors, ScalingMultipliers as SM } from '../../constants';
import { LogoCommon } from '../../components/common';
import ShadedButtonSquare from '../../components/common/ShadedButtonSquare';
import { NavigationContext } from '../../navigation/NavigationContext';
import AuthStore from '../../stores/AuthStore';
import NotificationStore from '../../stores/NotificationStore';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import Toast from 'react-native-root-toast';
import PlanStore from '../../stores/planStore';
//import apiAgent from '../../api/apiAgent';
import { TouchableOpacity } from 'react-native-gesture-handler';
import ResponseQueueStore from '../../stores/ResponseQueueStore';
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
      navContext?.setBack(() => () => {
        navigation.goBack();
      });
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

  /** Initializes data before rerouting or resolves errors. */
  async function reRouteInitializer() {
    await Promise.all([
      // TODO, restore when backend has been implemented
      //ResponseQueueStore.sendRequests(),
      QuestionnaireStore.getSurveyAnswers(),
      QuestionnaireStore.getSurveys(),
      PlanStore.initialize(),
    ]).catch((e) => {
      Toast.show('Palvelimeen ei saatu yhteyttä', {
        position: Toast.positions.CENTER,
      });
      NotificationStore.reRouteData = undefined;
      return;
    });
    //.then(reRouter);
    // Rerouting is currently disabled, since its functionality hasnt been verified after version upgrades
  }

  /** Attempts to send old requests from phone's memory and then empties queue in memory.  */
  async function sendOldRequests() {
    try {
      const response = await QuestionnaireStore.updateStore(
        await ResponseQueueStore.sendRequests()
      );
      if (response) await ResponseQueueStore.resetRequests();
    } catch (error) {
      console.log(`Error sending the requests: ${error}`);
    }
  }

  // Rerouting is currently disabled, since its functionality hasnt been verified after version upgrades
  /** Reroutes to survey or tracking-screens if app is opened from a notification 
  async function reRouter() {
    if (NotificationStore.reRouteData) {
      const reference = NotificationStore.reRouteData;
      switch (reference.type) {
        case 'kartoitus':
          navigation.navigate(reference.route);
          break;
        case 'seuranta':
          const plan = PlanStore.plans.find(
            (plan) => plan.questionId === reference.planQuestionId
          );
          if (!plan) {
            Toast.show('Suunnitelmaa ei löytynyt.', {
              position: Toast.positions.CENTER,
            });
            NotificationStore.reRouteData = undefined;
            return;
          }
          try {
            const question = await apiAgent.Survey.getQuestion(plan.questionId);
            const previousAnswerValue = QuestionnaireStore.savedData
              .find((q) => q.questionId == plan.questionId)
              ?.answers.slice(-1)[0].answer;
            navigation.navigate(reference.route, {
              previousAnswer: previousAnswerValue,
              question: question,
              plan: plan,
            });
          } catch (e) {
            Toast.show('Kysymyksen haku epäonnistui', {
              position: Toast.positions.CENTER,
            });
          }
          break;
        case 'muistutus':
          navigation.navigate(reference.route);
          break;
        default:
          break;
      }
    }
    NotificationStore.reRouteData = undefined;
  } */

  React.useEffect(() => {
    AuthStore.getUserData();
    // TODO, restore when backend has been implemented
    //sendOldRequests();
    if (NotificationStore.reRouteData) {
      //reRouteInitializer();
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
          navigation.navigate(route as any); // TODO fix typing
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

export default observer(MainMenuScreen);
