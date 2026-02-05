// Suunnitelman laadinta: goal fields

import React from 'react';
import type { ViewStyle } from 'react-native';
import { Text, View, StyleSheet } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import type { Plan } from '../../types/Plan';
import QuestionnairePlanTabContent from './QuestionnairePlanTabContent';
import type {
  deleteAction,
  deleteActionWithValue,
  editAction,
} from '../../types/Questionnaire';

interface props {
  props: {
    fullPlan: Plan[];
    currentPlanIndex: number;
    planQuestions: string[];
    changePlan: (val: Plan[]) => void;
    containerStyle?: ViewStyle;
  };
  planIndex: number;
  element: string;
  fullPlan: Plan;
  changePlan: (val: editAction) => void;
  deletePlan: (val: deleteAction) => void;
}

const QuestionnairePlanTab = (props: props) => {
  const handlerMiddleware = (val: editAction) => {
    props.changePlan({
      title: val.title,
      value: val.value,
      editIndex: val.editIndex,
    } as editAction);
  };

  const deletePlan = (val: deleteActionWithValue) => {
    props.deletePlan({ title: val.title, deleteIndex: val.deleteIndex });
  };

  return (
    <View style={style.containerStyle}>
      <View style={style.horizontalEdges}></View>
      <View style={style.boxArea}>
        <Text
          maxFontSizeMultiplier={1.2}
          minimumFontScale={1}
          style={style.titleStyle}
        >
          <Text style={style.titleBeginningStyle}>
            Tavoite {props.planIndex + 1}
          </Text>
          : {props.element}
        </Text>

        <QuestionnairePlanTabContent
          changePlan={(val: editAction) => handlerMiddleware(val)}
          deletePlan={(val: deleteActionWithValue) => deletePlan(val)}
          content={props.fullPlan.changeIdentification}
          title="changeIdentification"
          header={props.element}
          questionID={props.fullPlan.questionId}
          category={'changeIdentification'}
        />
        <QuestionnairePlanTabContent
          changePlan={(val: editAction) => handlerMiddleware(val)}
          deletePlan={(val: deleteActionWithValue) => deletePlan(val)}
          content={props.fullPlan.changePlans}
          title="changePlans"
          header={props.element}
          questionID={props.fullPlan.questionId}
          category={'changePlans'}
        />
        <QuestionnairePlanTabContent
          changePlan={(val: editAction) => handlerMiddleware(val)}
          content={props.fullPlan.practiceDays}
          title="practiceDays"
          header={props.element}
        />
        <QuestionnairePlanTabContent
          changePlan={(val: editAction) => handlerMiddleware(val)}
          deletePlan={(val: deleteActionWithValue) => deletePlan(val)}
          content={props.fullPlan.changeSubject}
          title="changeSubject"
          header={props.element}
          questionID={props.fullPlan.questionId}
          category={'changeSubject'}
        />
      </View>
      <View style={style.horizontalEdges}></View>
    </View>
  );
};

const style = StyleSheet.create({
  titleStyle: {
    fontSize: 15 * CommonStyles.commonFontRatio,
    marginBottom: 10 * CommonStyles.scalableFontRatio,
    alignSelf: 'center',
    width: '95%',
  },
  titleBeginningStyle: {
    color: Colors.purpleText,
    fontWeight: 'bold',
  },
  containerStyle: {
    flex: 1,
    flexDirection: 'row',
    padding: 10,
  },
  horizontalEdges: {
    flex: (0.2 * 1) / Math.pow(CommonStyles.heighToWidthRatio, 2),
  },
  boxArea: {
    flex: 1.1,
    flexDirection: 'column',
  },
});
export default QuestionnairePlanTab;
