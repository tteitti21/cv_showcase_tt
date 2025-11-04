/* Subplan content inside a square. Plus-sign at the corner of the square to add a new subplan line,
by pressing a subplan line inside the box, it's possible to edit the text or delete the line */

import React, { useState } from 'react';
import { FontAwesome5 } from '@expo/vector-icons';
import { Text, StyleSheet, View, Alert } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import QuestionnaireAddPlanModal from './QuestionnaireAddPlanModal';
import QuestionnairePlanDateModal from './QuestionnairePlanDateModal';
import QuestionnaireEditPlanModal from './QuestionnaireEditPlanModal';
import { Colors, CommonStyles } from '../../constants';

interface Props {
  title: keyof typeof titles;
  content: string[] | { practise: string; id: number }[];
  changePlan: (val: any) => void;
  deletePlan?: (val: any) => void;
  header?: string;
  questionID?: number;
  category?: string;
}

type PlanProps = string | string[];

/* visual titles for different parts of the plan */
const titles = {
  changeIdentification: 'Mitä haluan muuttaa?',
  changePlans: 'Miten harjoittelen asiaa?',
  changeSubject: 'Mistä asioista huomaan muutoksen tapahtuneen?',
  practiceDays: 'Harjoituspäivät',
  trackingDate: 'Seuranta-aika',
};

const QuestionnairePlanTabContent = (props: Props) => {
  const [modalVisibility, setModalVisibility] = useState(false);
  const [practiceModalVisibility, setPracticeModalVisibility] = useState(false);
  const [editModalVisibility, setEditModalVisibility] = useState(false);
  const [value, setValue] = useState('');
  const [editIndex, setEditIndex] = useState(-1);
  const daysDict = {
    MO: 'Maanantai',
    TU: 'Tiistai',
    WE: 'Keskiviikko',
    TH: 'Torstai',
    FR: 'Perjantai',
    SA: 'Lauantai',
    SU: 'Sunnuntai',
  };

  const changePlan = (value: PlanProps, editIndex: number) => {
    setModalVisibility(false);
    setPracticeModalVisibility(false);
    setEditModalVisibility(false);
    props.changePlan({ value, editIndex, title: props.title });
    setValue('');
    setEditIndex(-1);
  };
  //console.log('HERE I AM', props)
  const editPlanInput = (element: string, index: number) => {
    setValue(element);
    setEditIndex(index);
    setEditModalVisibility(true);
  };

  const closeAddPlanModal = () => {
    setModalVisibility(false);
    setValue('');
    setEditIndex(-1);
  };

  const closeEditPlanModal = () => {
    setEditModalVisibility(false);
    setValue('');
    setEditIndex(-1);
  };

  const openAddPlanModal = () => {
    if (props.content.length >= 3) {
      Alert.alert('Huomio!', 'Voit lisätä enintään kolme kohtaa.');
    } else {
      setModalVisibility(true);
    }
  };

  const deletePlan = (value: PlanProps, deleteIndex: number) => {
    setEditModalVisibility(false);
    props.deletePlan!({ value, deleteIndex, title: props.title });
    setValue('');
    setEditIndex(-1);
  };

  return (
    <View
      style={{
        ...style.borderStyle,
        minHeight: 30,
        justifyContent: 'center',
      }}
    >
      <Text
        maxFontSizeMultiplier={1.2}
        minimumFontScale={1}
        style={{ ...style.subTitle }}
      >
        {titles[props.title]}
      </Text>
      {props.content.length > 0 &&
        props.title !== 'changePlans' &&
        props.title !== 'practiceDays' && (
          <>
            {props.content.map((element, index) => (
              <TouchableOpacity
                activeOpacity={0.8}
                key={index}
                onPress={() =>
                  editPlanInput(
                    typeof element == 'string' ? element : element.practise,
                    index
                  )
                }
              >
                <View style={style.planRow}>
                  <FontAwesome5
                    name={'pen'}
                    size={17 * Math.pow(CommonStyles.scalableFontRatio, 0.8)}
                    color={Colors.purpleLight}
                    style={{ marginRight: 5 }}
                  />
                  <Text style={style.textMargin}>
                    {index + 1}:{' '}
                    {typeof element == 'string' ? element : element.practise}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}
      {props.title === 'changePlans' && (
        <>
          {props.content.map((element, index) => (
            <TouchableOpacity
              activeOpacity={0.8}
              key={index}
              onPress={() =>
                editPlanInput(
                  typeof element == 'string' ? element : element.practise,
                  index
                )
              }
            >
              <View style={style.planRow}>
                <FontAwesome5
                  name={'pen'}
                  size={17 * Math.pow(CommonStyles.scalableFontRatio, 0.8)}
                  color={Colors.purpleLight}
                  style={style.planIcon}
                />
                <Text style={style.textMargin}>
                  {index + 1}:{' '}
                  {typeof element == 'string' ? element : element.practise}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </>
      )}
      {props.title === 'practiceDays' && (
        <>
          {props.content.map((element, index) => (
            <TouchableOpacity
              activeOpacity={0.8}
              key={index}
              onPress={() => setPracticeModalVisibility(true)}
            >
              <Text style={style.practiseDaysContentText} key={index}>
                {daysDict[element as keyof typeof daysDict]}
              </Text>
            </TouchableOpacity>
          ))}
        </>
      )}

      <View style={{ alignSelf: 'flex-end' }}>
        {props.title !== 'practiceDays' ? (
          <TouchableOpacity onPress={() => openAddPlanModal()}>
            <FontAwesome5
              name={'plus'}
              style={style.plusIcon}
              size={16 * Math.pow(CommonStyles.scalableFontRatio, 0.8)}
              color={Colors.purpleLight}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => setPracticeModalVisibility(true)}>
            <FontAwesome5
              name={'plus'}
              style={style.plusIcon}
              size={16 * Math.pow(CommonStyles.scalableFontRatio, 0.8)}
              color={Colors.purpleLight}
            />
          </TouchableOpacity>
        )}
      </View>
      <QuestionnaireAddPlanModal
        changePlan={(val: PlanProps) => changePlan(val, -1)}
        visibility={modalVisibility}
        closeModal={closeAddPlanModal}
        value={value}
        upperHeader={props.header}
        lowerHeader={titles[props.title]}
        questionID={props.questionID}
        category={props.category}
      />
      <QuestionnairePlanDateModal
        changePlan={(selectedDays: (keyof typeof daysDict)[]) =>
          changePlan(selectedDays, -1)
        }
        closeModal={() => setPracticeModalVisibility(false)}
        visible={practiceModalVisibility}
        days={props.content as (keyof typeof daysDict)[]}
        header={props.header}
      />
      <QuestionnaireEditPlanModal
        changePlan={(val: PlanProps) => changePlan(val, editIndex)}
        deletePlan={(val: PlanProps) => deletePlan(val, editIndex)}
        visibility={editModalVisibility}
        closeModal={closeEditPlanModal}
        value={value}
        upperHeader={props.header}
      />
    </View>
  );
};

const style = StyleSheet.create({
  scrollView: {
    position: 'relative',
    width: '100%',
    alignContent: 'center',
  },
  subTitle: {
    width: '100%',
    fontSize: 12.5 * CommonStyles.commonFontRatio,
  },
  borderStyle: {
    borderWidth: 2.7 * Math.pow(CommonStyles.scalableFontRatio, 0.8),
    borderColor: Colors.purpleLight,
    padding:
      CommonStyles.scalableFontRatio < 1
        ? 8 * CommonStyles.scalableFontRatio
        : 8,
    paddingLeft: 4 * Math.pow(CommonStyles.scalableFontRatio, 2),
    marginVertical: 4 * Math.pow(CommonStyles.scalableFontRatio, 0.5),
  },
  planRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  planIcon: {
    marginRight: 5,
  },
  plusIcon: {
    paddingRight: 5,
    paddingTop: 1,
  },
  textMargin: {
    marginRight: '8%',
    fontSize: 11.5 * CommonStyles.commonFontRatio,
  },
  practiseDaysContentText: {
    marginTop: 6 * CommonStyles.scalableFontRatio,
    fontSize: 11.5 * CommonStyles.commonFontRatio,
    paddingLeft: 15 * Math.pow(CommonStyles.scalableFontRatio, 0.8),
  },
});

export default QuestionnairePlanTabContent;
