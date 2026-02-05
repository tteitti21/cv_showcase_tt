import React from 'react';
import _ from 'lodash';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import { useState } from 'react';
import type { FC } from 'react';
import ProgressBarButton from './ProgressBarButton';
import CheckBox from '../common/Checkbox';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

interface props {
  selectionDone: (selectedValues: string[]) => void;
  values: string[];
  preSelected?: string[];
  lockPreselected?: boolean;
}

const QuestionnaireSelectThreeToPlan: FC<props> = (props) => {
  const [selected, setSelected] = useState<string[]>(props.preSelected || []);

  /** Set the 1-3 selected topics as a plan Questions, 
  create plan templates from those topics, finally setContentType to 'Plan'. */
  const transitionHandler = () => {
    if (selected.length < 1) {
      Alert.alert(
        'Huomio!',
        'Sinun täytyy valita vähintään yksi kehityskohta ensin.'
      );
      return;
    } else {
      props.selectionDone(selected);
      setSelected([]);
    }
  };

  /** If State already includes the choice, clicking it again will remove it
  from the State. If 3 options are selected => Alert instead.
  Otherwise adds the choice to the State. */
  const checkBoxFunction = (val: string) => {
    if (selected.includes(val)) {
      const copy = [...selected];
      const index = copy.findIndex((element) => element === val);
      copy.splice(index, 1);
      setSelected(copy);
      return;
    }
    if (selected.length === 3) {
      Alert.alert('Huomio!', 'Voit valita korkeintaan kolme kohtaa.');

      return;
    }
    setSelected((arr) => [...arr, val]);
  };

  return (
    <View style={{ flex: 1, flexDirection: 'column' }}>
      <View style={{ flex: 0.25 }}></View>
      <View style={{ flex: 0.3, justifyContent: 'space-around' }}>
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          style={style.mainTitle}
        >
          Valitse 1 - 3 {'\n'}kehityskohtaa
        </Text>
      </View>
      <View style={{ flex: 0.05 }}></View>

      <View style={{ flex: 1 }}>
        <ScrollViewWithIndicator>
          {/** questionnaireAnswers = list of presentationForm strings */}
          {props.values.map((element: string, index: number) => {
            const disabled =
              props.preSelected &&
              props.preSelected.includes(element) &&
              props.lockPreselected;
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={disabled}
                onPress={() => checkBoxFunction(element)}
                key={index}
                style={[style.boxContainer, disabled && { opacity: 0.7 }]}
              >
                <Text
                  maxFontSizeMultiplier={1.2}
                  minimumFontScale={1}
                  style={style.checkBoxText}
                >
                  {element}
                </Text>
                <View style={style.checkBoxPosition}>
                  <CheckBox
                    value={selected.includes(element)}
                    onValueChange={() =>
                      !disabled ? checkBoxFunction(element) : null
                    }
                    boxStyle={{
                      ...style.checboxStyle,
                      opacity: disabled ? 0.7 : 1,
                    }}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollViewWithIndicator>
      </View>

      <View style={[style.ButtonLayoutSelectPlans, { flex: 0.3 }]}>
        <ProgressBarButton
          title={'Suunnitelmaan'}
          onPress={() => transitionHandler()}
        />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  mainTitle: {
    textAlign: 'center',
    fontSize: 24 * CommonStyles.commonFontRatio,
    color: '#2d8484',
  },
  ButtonLayoutSelectPlans: {
    alignItems: 'center',
    justifyContent: 'space-around',
    top: '1.5%',
  },
  checkBoxText: {
    width: '80%',
    color: 'white',
    fontSize: 13.5 * CommonStyles.commonFontRatio,
    fontWeight: '500',
  },
  checboxStyle: {
    width: 22 * CommonStyles.scalableFontRatio,
    height: 22 * CommonStyles.scalableFontRatio,
    borderColor: Colors.white,
    borderWidth: 1.7 * CommonStyles.scalableFontRatio,
  },
  checkBoxPosition: {
    position: 'absolute',
    right: 30 * CommonStyles.scalableFontRatio,
  },
  boxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18 * Math.pow(CommonStyles.scalableFontRatio, 0.7),
    backgroundColor: '#847ea1',
    marginTop: 7 * Math.pow(CommonStyles.scalableFontRatio, 0.7),
  },
});

export default QuestionnaireSelectThreeToPlan;
