/* Main screen that lists all the plans and
lets the user edit them */

import React from 'react';
import { View, StyleSheet, Alert, BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LogoCommon } from '../../components/common';
import PlanStore from '../../stores/planStore';
import type { Plan } from '../../types/Plan';
import QuestionnairePlanContent from '../../components/Questionnaire/QuestionnairePlanContent';
import ProgressBarButton from '../../components/Questionnaire/ProgressBarButton';
import PlanDeleting from '../../components/plan/PlanDeleting';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import { NavigationContext } from '../../navigation/NavigationContext';
import type {
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const PlanSingleScreen = ({
  route,
}: StackScreenProps<StackParamList, 'PlanSingleScreen'>) => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();
  const plan = route.params.plan;

  /* local copy of edited plan, used to refresh screen
  stored as an array for compability with questionnaireplancontent
  does not directly update planstore */
  const [newPlan, setNewPlan] = React.useState<Plan[]>([
    {
      title: plan.title,
      changeIdentification: [...plan.changeIdentification],
      changePlans: [...plan.changePlans],
      changeSubject: [...plan.changeSubject],
      practiceDays: [...plan.practiceDays],
      trackingDate: plan.trackingDate,
      notificationId: plan.notificationId,
      questionId: plan.questionId,
      startValue: plan.startValue,
      surveyId: plan.surveyId,
    },
  ]);
  const planUpdated = React.useRef<boolean>(false);

  const navContext = React.useContext(NavigationContext);

  /* Add warnings to navigation if plans are updated. */
  React.useEffect(() => {
    if (planUpdated.current) {
      navContext?.setHomeWarning('Tallentamattomia muutoksia ei tallenneta.');
      navContext?.setBack(() => askToSavePlans);
      const backSub = BackHandler.addEventListener('hardwareBackPress', () => {
        askToSavePlans();
        return true;
      });
      return () => {
        navContext?.setHomeWarning(null);
        navContext?.setBack(null);
        backSub.remove();
      };
    }
  }, [newPlan]);

  /* Prompt when navigating back if plans are changed but not saved. */
  const askToSavePlans = () => {
    Alert.alert('Huomio!', 'Tallennetaanko suunnitelman uusimmat muutokset?', [
      {
        text: 'Ei',
        style: 'cancel',
        onPress: () => {
          navigation.reset({
            index: 1,
            routes: [{ name: 'MainMenuScreen' }, { name: 'PlanMainScreen' }],
          });
        },
      },
      {
        text: 'Kyllä',
        onPress: savePlans,
      },
    ]);
  };

  const savePlans = async () => {
    /* save new plans to planstore and reset navigation stack
    to force new plans to be updated on planmainscreen */
    await PlanStore.updatePlans(newPlan[0] as Plan);
    await PlanStore.createReminderNotifications();
    await PlanStore.createTrackingNotifications();
    navigation.reset({
      index: 1,
      routes: [{ name: 'MainMenuScreen' }, { name: 'PlanMainScreen' }],
    });
  };

  const [deleting, setDeleting] = React.useState<boolean>(false);

  /* Header title and logo */
  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'plan'} />,
    });
  }, []);

  /* Check if this plan has a previous version in archive, if so, ask user if they prefer to use it */
  React.useEffect(() => {
    /* If current plan has content, do not proceed */
    if (!PlanStore.isPlanEmpty(plan)) return;

    /* Look for archived plan, if one is found, check that it is not empty. */
    const archivedPlan = PlanStore.planArchive.find(
      (p) => p.questionId == plan.questionId
    );
    if (!archivedPlan) return;
    if (PlanStore.isPlanEmpty(archivedPlan)) return;

    Alert.alert(
      'Kehityskohteesta löytyi aiempi versio.',
      `Otetaanko vanha suunnitelma pohjaksi?${archivedPlan.endValue && `\nAloitit suunnitelman arvolla ${archivedPlan.startValue} ja päädyit arvoon ${archivedPlan.endValue}`}.`,
      [
        {
          text: 'Ei',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Kyllä',
          onPress: async () => {
            const lastAnswers = await QuestionnaireStore.getLastAnswers();
            const question = lastAnswers.find(
              (q) => q.questionId == archivedPlan.questionId
            );
            if (question?.answers && question.answers.length > 0) {
              archivedPlan.startValue = question.answers?.[
                question.answers.length - 1
              ]?.answer as number;
            }
            setNewPlan([archivedPlan]);
          },
          style: 'default',
        },
      ]
    );
  }, []);

  /** Sends predetermined button as a prop that will then be set in the
    corresponding flexbox */
  const buttonSetup: React.FC = () => {
    return (
      <View style={styles.buttonRow}>
        <ProgressBarButton
          direction="row"
          onPress={() => {
            Alert.alert(
              'Haluatko varmasti poistaa suunnitelman:',
              `${newPlan[0]?.title}?`,
              [
                {
                  text: 'Peruuta',
                  onPress: () => {},
                  style: 'cancel',
                },
                {
                  text: 'Poista',
                  onPress: async () => {
                    setDeleting(true);
                  },
                  style: 'destructive',
                },
              ]
            );
          }}
          title="Poista"
        />
        <ProgressBarButton
          direction="row"
          onPress={savePlans}
          title="Tallenna"
        />
      </View>
    );
  };
  return !deleting ? (
    <>
      {newPlan.map((p) => (
        <QuestionnairePlanContent
          fullPlan={[p]}
          currentPlanIndex={0}
          planQuestions={[p.title]}
          changePlan={(changedPlan: Plan[]) => {
            planUpdated.current = true;
            setNewPlan(changedPlan);
          }}
          key={p.title}
          button={buttonSetup}
          planIndex={route.params.index}
        />
      ))}
    </>
  ) : (
    <PlanDeleting
      plan={newPlan[0] as Plan}
      afterDelete={() =>
        navigation.reset({
          index: 1,
          routes: [{ name: 'MainMenuScreen' }, { name: 'PlanMainScreen' }],
        })
      }
    />
  );
};

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
  },
});

export default PlanSingleScreen;
