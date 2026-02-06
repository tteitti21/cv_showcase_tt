// Suunnitelman laadinta

import React, { useEffect, useRef } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import { CommonStyles, Colors } from '../../constants';
import type { Plan } from '../../types/Plan';
import QuestionnairePlanTab from './QuestionnairePlanTab';
import type { editAction } from '../../types/Questionnaire';
import type { deleteAction, editActionString } from '../../types/Questionnaire';
import QuestionnairePlanTrackingButtons from './QuestionnairePlanTrackingButtons';
import NotificationStore, {
  type Permissions,
} from '../../stores/NotificationStore';
import ButtonWithIcon from '../common/ButtonWithIcon';
import { FontAwesome } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native-gesture-handler';
import BaseModal from '../common/BaseModal';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

interface props {
  fullPlan: Plan[];
  currentPlanIndex: number;
  planQuestions: string[];
  changePlan: (val: Plan[]) => void;
  containerStyle?: ViewStyle;
  button?: React.FC;
  planIndex?: number;
}

const QuestionnairePlanContent = (props: props) => {
  // Pushes a new value to a subplan array if the val.editIndex is -1 or changes the value

  const [notificationsAllowed, setNotificationsAllowed] =
    React.useState<Permissions>();
  const appState = useRef(AppState.currentState);

  const [info, setInfo] = React.useState<boolean>(false);
  const infoText =
    'Seuranta-aikamuistutus ilmoittaa puhelimeesi, kun on aika täyttää suunnitelmaan liittyvä väittämä uudestaan.\n\nTämä suositellaan tehtäväksi noin 2 viikon välein, sillä silloin se auttaa sinua arvioimaan suunnitelmasi vaikutusta.';
  const hypher = new Hypher(finnish);

  useEffect(() => {
    const fetchPermission = async () => {
      setNotificationsAllowed(
        await NotificationStore.allowsNotificationsAsync()
      );
    };
    fetchPermission().catch(console.error);
  }, []);

  /* Tracks appstate and causes refresh when returning to foreground */
  useEffect(() => {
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

  /* Tracks appstate and causes refresh when returning to foreground */
  useEffect(() => {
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

  const planChangeHandler = (val: editAction, planIndex: number) => {
    const fullPlanCopy = props.fullPlan;
    if (!fullPlanCopy[planIndex]) return;

    if (val.title === 'practiceDays') {
      // replace previous practiseDays array with a new array
      fullPlanCopy[planIndex][val.title] = val.value;
      props.changePlan(fullPlanCopy);
    } else if (val.title === 'trackingDate') {
      fullPlanCopy[planIndex][val.title] = val.value;
      props.changePlan(fullPlanCopy);
    } else if (val.title == 'changePlans' && val.editIndex >= 0) {
      fullPlanCopy[planIndex][val.title][val.editIndex] = {
        practise: val.value,
        id: Date.now(),
      };
    } else if (val.title == 'changePlans' && val.editIndex < 0) {
      fullPlanCopy[planIndex][val.title].push({
        practise: val.value,
        id: Date.now(),
      });
      props.changePlan(fullPlanCopy);
    } else if (val.title !== 'changePlans' && val.editIndex < 0) {
      fullPlanCopy[planIndex][val.title].push(val.value);
      props.changePlan(fullPlanCopy);
    } else {
      fullPlanCopy[planIndex][val.title][val.editIndex] = val.value;
      props.changePlan(fullPlanCopy);
    }
  };

  // Delete a subplan from a plan array
  const deletePlanHandler = (val: deleteAction, planIndex: number) => {
    const updatedPlan = props.fullPlan;
    if (!updatedPlan[planIndex]) return;
    
    if (val.title == 'practiceDays') {
      updatedPlan[planIndex][val.title] = updatedPlan[planIndex][
        val.title
      ].filter((element, index: number) => index != val.deleteIndex);
    } else if (val.title !== 'trackingDate') {
      const temp = updatedPlan[planIndex][val.title] as any;
      updatedPlan[planIndex][val.title] = temp.filter(
        (element: any, index: number) => index != val.deleteIndex
      );
    }
    props.changePlan(updatedPlan);
  };

  /** Used for tracking buttons */
  const handlerMiddleware = (val: editActionString) => {
    planChangeHandler(
      { title: val.title, value: val.value, editIndex: val.editIndex },
      props.currentPlanIndex
    );
  };

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 1.25 }}></View>
      <View style={{ flex: 0.75, justifyContent: 'center' }}>
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          style={style.mainTitleStyle}
        >
          Suunnitelman laadinta
        </Text>
      </View>

      <View style={{ flex: 4.45 }}>
        <ScrollViewWithIndicator style={style.scrollView}>
          {props.planQuestions.map((element: string, planIndex: number) => (
            <View key={planIndex}>
              {planIndex === props.currentPlanIndex && (
                <QuestionnairePlanTab
                  props={props}
                  planIndex={props.planIndex ? props.planIndex : planIndex}
                  element={element}
                  fullPlan={props.fullPlan[planIndex] as Plan}
                  changePlan={(val: editAction) =>
                    planChangeHandler(val, planIndex)
                  }
                  deletePlan={(val: deleteAction) =>
                    deletePlanHandler(val, planIndex)
                  }
                />
              )}
            </View>
          ))}
        </ScrollViewWithIndicator>
      </View>
      {/* Reminder and tracking if notifications allowed */}
      {notificationsAllowed?.granted ? (
        <View style={{ flex: 1.75, flexDirection: 'column', paddingTop: '3%' }}>
          <View
            style={{
              flex: 0.75,
              flexDirection: 'row',
              justifyContent: 'center',
              alignSelf: 'center',
              width: '87%',
            }}
          >
            <View
              style={{
                flex: 1,
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <TouchableOpacity
                extraButtonProps={{
                  rippleColor: Colors.white,
                  exclusive: true,
                }}
                style={style.subTitleContainer}
                onPress={() => setInfo(!info)}
              >
                <Text
                  maxFontSizeMultiplier={1.1}
                  minimumFontScale={1}
                  style={style.subTitle}
                >
                  {'Seuraavan seurantakartoituksen\najankohta'}
                </Text>
                <FontAwesome
                  style={{ top: '-1%' }}
                  name="question-circle-o"
                  size={14 * CommonStyles.scalableFontRatio}
                  color="black"
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ flex: 0.7 }}>
            {props.planQuestions.map((element: string, planIndex: number) => (
              <View key={planIndex}>
                {planIndex == props.currentPlanIndex && (
                  <QuestionnairePlanTrackingButtons
                    previousReminderDate={
                      props.fullPlan[planIndex]?.trackingDate
                    }
                    changePlan={(val: editActionString) =>
                      handlerMiddleware(val)
                    }
                  />
                )}
              </View>
            ))}
          </View>
        </View>
      ) : (
        <View
          style={{
            flex: 1.8,
            justifyContent: notificationsAllowed?.canAskAgain
              ? 'flex-end'
              : 'center',
          }}
        >
          <Text
            maxFontSizeMultiplier={1.1}
            minimumFontScale={1}
            style={style.noNotifText}
          >
            {`Ilmoituksia ei ole sallittu. Jos haluat saada muistutuksen seuraavasta seurantakartoituksesta, salli ilmoitukset${notificationsAllowed?.canAskAgain ? '' : ' laitteesi asetuksista'}.`}
          </Text>
          {notificationsAllowed?.canAskAgain && (
            <ButtonWithIcon
              color={Colors.purpleDark}
              title="Salli"
              onPress={async () => {
                setNotificationsAllowed(
                  await NotificationStore.askForPermission()
                );
              }}
            />
          )}
        </View>
      )}
      {/** If modifying plans, button comes from props. In survey progressbarButton
       comes from absolute positions instead.*/}
      <View style={[style.ButtonLayoutPlanDefinition, { flex: 1.3 }]}>
        {props.button ? <props.button /> : undefined}
      </View>

      {/* Info modal for when seuranta-aika button is pressed. */}
      {info && (
        <BaseModal
          isModalVisible
          title="Seuranta-aika"
          closeModal={() => {
            setInfo(false);
          }}
          onRequestClose={() => setInfo(false)}
        >
          <View style={style.textWrap}>
            <ScrollViewWithIndicator indicatorColor={Colors.purpleDark}>
              <Text android_hyphenationFrequency="full" style={style.textStyle}>
                {hypher.hyphenateText(infoText)}
              </Text>
            </ScrollViewWithIndicator>
          </View>
          <View style={style.buttonWrap}>
            <ButtonWithIcon
              color={Colors.purpleDark}
              title="Takaisin"
              onPress={() => setInfo(false)}
            />
          </View>
        </BaseModal>
      )}
    </View>
  );
};

const style = StyleSheet.create({
  subTitle: {
    fontSize: 17 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    marginRight: 1 * CommonStyles.scalableFontRatio,
  },
  subTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginLeft: 10 * CommonStyles.scalableFontRatio,
    paddingTop: '1%',
    bottom: `${2 * Math.pow(CommonStyles.heighToWidthRatio, 1.3)}%`,
  },
  scrollView: {
    position: 'relative',
    width: '100%',
    alignContent: 'center',
  },
  buttonPosition: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  noNotifText: {
    fontSize: 14 * CommonStyles.commonFontRatio,
    alignSelf: 'center',
    width: '95%',
    textAlign: 'center',
  },
  mainTitleStyle: {
    alignSelf: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
    color: Colors.titleColor,
    bottom: (30 * 1) / Math.pow(CommonStyles.heighToWidthRatio, 3),
  },
  ButtonLayoutPlanDefinition: {
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  textStyle: {
    lineHeight: 24 * CommonStyles.lineHeight,
    fontSize: 15 * CommonStyles.commonFontRatio,
  },
  textWrap: {
    maxHeight: '60%',
  },
  buttonWrap: {
    width: '100%',
    justifyContent: 'center',
    marginTop: 10 * CommonStyles.scalableFontRatio,
  },
});

export default QuestionnairePlanContent;
