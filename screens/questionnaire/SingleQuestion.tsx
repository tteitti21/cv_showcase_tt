import React, { useRef } from 'react';
import { Alert, AppState, StyleSheet, Text, View } from 'react-native';
import QuestionAnwserArea from '../../components/Questionnaire/QuestionAnwserArea';
import ShadedButton from '../../components/common/ShadedButton';
import { useNavigation } from '@react-navigation/native';
import { CommonStyles, Colors } from '../../constants';
import { BaseModal, ButtonWithIcon, LogoCommon } from '../../components/common';
import QuestionnairePlanTrackingButtons from '../../components/Questionnaire/QuestionnairePlanTrackingButtons';
import planStore from '../../stores/planStore';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import PlanNewAnswerBottom from '../../components/plan/PlanNewAnswerBottom';
import NotificationStore, {
  type Permissions,
} from '../../stores/NotificationStore';
import Toast from 'react-native-root-toast';
import type {
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const styles = StyleSheet.create({
  title: {
    width: '70%',
    alignSelf: 'center',
    fontSize: 20 * CommonStyles.commonFontRatio,
    color: Colors.titleColor,
    marginBottom: 10 * CommonStyles.lineHeight,
    textAlign: 'center',
  },
  text: {
    fontSize: 15.65 * CommonStyles.commonFontRatio,
    marginBottom: '5%',
    textAlign: 'center',
  },
  change: {
    width: '70%',
    alignSelf: 'center',
    fontSize: 16 * CommonStyles.commonFontRatio,
    marginBottom: 5 * CommonStyles.lineHeight,
  },
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  rowOfButtons: {
    flexDirection: 'row',
    margin: '5%',
    justifyContent: 'space-evenly',
  },
});

const SingleQuestionScreen = (
  props: StackScreenProps<StackParamList, 'SingleSurvey'>
) => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  const questionWithAnswer = {
    ...props.route.params.question,
    answer: props.route.params.previousAnswer,
  };

  const [modalVisible, showModal] = React.useState<boolean>(false);
  const [finished, setFinished] = React.useState<boolean>(false);
  const [section, setSection] = React.useState<'question' | 'trackingDate'>(
    'question'
  );
  const [notificationsAllowed, setNotificationsAllowed] =
    React.useState<Permissions>();

  const appState = useRef(AppState.currentState);

  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon="survey" />,
    });
    const fetchPermission = async () => {
      setNotificationsAllowed(
        await NotificationStore.allowsNotificationsAsync()
      );
    };
    fetchPermission().catch(console.error);
  }, []);

  /* Tracks appstate and causes refresh when returning to foreground */
  React.useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        const fetchPermission = async () => {
          setNotificationsAllowed(
            await NotificationStore.allowsNotificationsAsync()
          );
        };
        fetchPermission().catch(console.error);
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
      {section == 'question' ? (
        <>
          <QuestionAnwserArea
            question={questionWithAnswer}
            previousAnswer={props.route.params.previousAnswer}
          />
          <PlanNewAnswerBottom
            changeIdenticators={props.route.params.plan.changeSubject}
            onPress={() =>
              Alert.alert('Vahvistus', 'Haluatko tallentaa uuden arvon?', [
                {
                  text: 'Ei',
                  style: 'cancel',
                  onPress: () => {},
                },
                {
                  text: 'Kyllä',
                  style: 'default',
                  onPress: async () => {
                    try {
                      await QuestionnaireStore.setSurveyAnswers(
                        [questionWithAnswer],
                        'seuranta',
                        props.route.params.plan.surveyId
                      );
                      showModal(true);
                      setSection('trackingDate');
                    } catch (error) {
                      Toast.show(`Vastauksen tallennus epäonnistui.`, {
                        position: Toast.positions.CENTER,
                      });
                    }
                  },
                },
              ])
            }
          />
        </>
      ) : section === 'trackingDate' && !modalVisible && !finished ? (
        <View
          style={{
            position: 'absolute',
            flex: 1,
            height: '100%',
            width: '100%',
          }}
        >
          <View style={{ flex: 0.25 }}></View>
          <View style={{ flex: 0.2, justifyContent: 'center' }}>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={[
                styles.title,
                { fontSize: 24 * CommonStyles.commonFontRatio },
              ]}
            >
              {props.route.params.plan.title}
            </Text>
          </View>

          <View style={{ flex: 0.13, justifyContent: 'center' }}>
            <Text
              maxFontSizeMultiplier={1.2}
              minimumFontScale={1}
              style={styles.title}
            >
              Seuranta-aika
            </Text>
          </View>
          <View style={{ flex: 0.08, justifyContent: 'center' }}>
            <QuestionnairePlanTrackingButtons
              changePlan={({ value }) => {
                props.route.params.plan.trackingDate = value;
              }}
            />
          </View>
          <View style={{ flex: 0.2 }}></View>
          <View style={{ flex: 0.15, justifyContent: 'center' }}>
            <ShadedButton
              text="Tallenna"
              onPress={async () => {
                try {
                  await planStore.updatePlans(props.route.params.plan);
                  setFinished(true);
                } catch (e) {
                  console.error(e);
                }
                navigation.navigate('MainMenuScreen');
              }}
            />
          </View>
        </View>
      ) : (
        <></>
      )}

      <View>
        <BaseModal
          isModalVisible={modalVisible}
          title="Kiitos vastaamisesta!"
          closeModal={() => showModal(false)}
        >
          {notificationsAllowed?.granted ? (
            <View>
              <Text style={styles.text}>
                Määritä kehittämiskohteelle seuraava seuranta-ajankohta
              </Text>
              <ButtonWithIcon
                color={Colors.purpleDark}
                title="OK"
                onPress={() => showModal(false)}
              />
            </View>
          ) : (
            <View>
              <Text style={styles.text}>
                {`Ilmoituksia ei ole sallittu. Jos haluat asettaa harjoitteille päivittäiset muistutukset, salli ilmoitukset${notificationsAllowed?.canAskAgain ? '' : ' laitteesi asetuksista'}.`}
              </Text>
              <View style={styles.rowOfButtons}>
                {notificationsAllowed?.canAskAgain && (
                  <ButtonWithIcon
                    color={Colors.purpleDark}
                    title="Salli"
                    style={{ width: 72 * CommonStyles.scalableFontRatio }}
                    onPress={async () => {
                      const response =
                        await NotificationStore.askForPermission();
                      if (response?.granted) {
                        showModal(false);
                      }
                      setNotificationsAllowed(response);
                    }}
                  />
                )}
                <ButtonWithIcon
                  color={Colors.purpleDark}
                  title={`${notificationsAllowed?.canAskAgain ? 'Ohita' : 'OK'}`}
                  style={{ width: 72 * CommonStyles.scalableFontRatio }}
                  onPress={async () => {
                    // Create a notification with default date
                    props.route.params.plan.trackingDate =
                      new Date().toISOString();
                    await planStore.updatePlans(props.route.params.plan);
                    showModal(false);
                    setFinished(true);
                    navigation.navigate('MainMenuScreen');
                  }}
                />
              </View>
            </View>
          )}
        </BaseModal>
      </View>
    </View>
  );
};

export default SingleQuestionScreen;
