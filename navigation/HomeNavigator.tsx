import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MainMenuScreen from '../screens/home/MainMenuScreen';
import ProfileScreen from '../screens/user/ProfileScreen';
import DatabankMainScreen from '../screens/databank/DatabankMainScreen';
import DatabankSingleScreen from '../screens/databank/DatabankSingleScreen';
import QuestionnaireAnwserScreen from '../screens/questionnaire/QuestionnaireAnwserScreen';
import MainQuestionnaireScreen from '../screens/questionnaire/MainQuestionnaireScreen';
import QuestionnaireHistoryScreen from '../screens/questionnaire/QuestionnaireHistoryScreen';
import QuizMainScreen from '../screens/quiz/QuizMainScreen';
import QuizSingleScreen from '../screens/quiz/QuizSingleScreen';
import QuizReviewScreen from '../screens/quiz/QuizReviewScreen';
import PlanMainScreen from '../screens/plan/PlanMainScreen';
import PlanSingleScreen from '../screens/plan/PlanSingleScreen';
import CalendarWeekScreen from '../screens/calendar/CalendarWeekScreen';
import EnrollScreen from '../screens/enroll/EnrollScreen';
import KeyCreationScreen from '../screens/enroll/KeyCreationScreen';
import UserStore from '../stores/UserStore';
import AuthStore from '../stores/AuthStore';
import SingleQuestionScreen from '../screens/questionnaire/SingleQuestion';
import PlanTopicScreen from '../screens/plan/PlanTopicScreen';
import { AppInfo } from '../screens/home/AppInfo';
import { CommonStyles } from '../constants';
import type { StackParamList } from '../types/Navigation';
import { Platform } from 'react-native';

const HomeStack = createStackNavigator<StackParamList>();

export default function HomeStackScreen() {
  React.useEffect(() => {
    AuthStore.getUserData();
  }, []);

  return (
    <HomeStack.Navigator
      screenOptions={() => ({
        animationEnabled: Platform.OS != 'ios',
        headerTitleAlign: 'center',
        headerTitle: '',
        headerTitleContainerStyle: { top: 30 },
        headerTransparent: true,
        headerBackTitleVisible: false,
        headerLeft: () => null,
        headerRightContainerStyle: { height: CommonStyles.screenHeight * 0.15 },
      })}
      initialRouteName={
        UserStore.anonKey == null ? 'AppInfo' : 'MainMenuScreen'
      }
    >
      <HomeStack.Screen
        name="AppInfo"
        component={AppInfo}
        initialParams={{ firstShow: true }}
      />
      <HomeStack.Screen
        name="KeyCreationScreen"
        component={KeyCreationScreen}
      />
      <HomeStack.Screen name="EnrollScreen" component={EnrollScreen} />
      <HomeStack.Screen name="MainMenuScreen" component={MainMenuScreen} />
      <HomeStack.Screen
        name="DatabankMainScreen"
        component={DatabankMainScreen}
      />
      <HomeStack.Screen
        name="DatabankSingleScreen"
        component={DatabankSingleScreen}
      />
      <HomeStack.Screen name="ProfileScreen" component={ProfileScreen} />
      <HomeStack.Screen name="PlanMainScreen" component={PlanMainScreen} />
      <HomeStack.Screen name="PlanSingleScreen" component={PlanSingleScreen} />
      <HomeStack.Screen name="PlanTopicScreen" component={PlanTopicScreen} />
      <HomeStack.Screen
        name="MainQuestionnaireScreen"
        component={MainQuestionnaireScreen}
      />
      <HomeStack.Screen
        name="QuestionnaireAnwserScreen"
        component={QuestionnaireAnwserScreen}
      />
      <HomeStack.Screen
        name="QuestionnaireHistoryScreen"
        component={QuestionnaireHistoryScreen}
      />
      <HomeStack.Screen name="SingleSurvey" component={SingleQuestionScreen} />
      <HomeStack.Screen name="QuizMainScreen" component={QuizMainScreen} />
      <HomeStack.Screen name="QuizSingleScreen" component={QuizSingleScreen} />
      <HomeStack.Screen name="QuizReviewScreen" component={QuizReviewScreen} />
      <HomeStack.Screen
        name="CalendarWeekScreen"
        component={CalendarWeekScreen}
      />
    </HomeStack.Navigator>
  );
}
