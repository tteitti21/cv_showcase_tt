// A "popup window" that opens over "suunnitelman laadinta" screen to write a line to a subplan

import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { BaseModal, ButtonWithIcon, TextInputField } from '../common';
import { Colors, CommonStyles } from '../../constants';
import { Text } from 'react-native';
import QuestionnaireStore from '../../stores/QuestionnaireStore';

interface props {
  changePlan: (v: string | string[]) => void;
  visibility: boolean;
  closeModal: () => void;
  value: string;
  upperHeader?: string;
  lowerHeader?: string;
  questionID?: number;
  category?: string;
}

const QuestionnaireAddPlanModal = (props: props) => {
  const [description, setDescription] = useState(props.value);
  const [lowerHeader, setLowerHeader] = useState(props.lowerHeader);
  const [upperHeader, setUpperHeader] = useState(props.upperHeader);
  const [exampleTextArray, setExampleTextArray] = useState<string[]>([]);

  /** Finds pre-defined development subjects for given question. */
  const exampleTexts = () => {
    if (props.questionID) {
      let exampleTexts = QuestionnaireStore.survey.questions.find(
        (questionL) => questionL.id == props.questionID
      );
      if (exampleTexts) {
        if (
          exampleTexts.exampleWhatToChange &&
          props.category == 'changeIdentification'
        ) {
          setExampleTextArray(exampleTexts.exampleWhatToChange);
        } else if (
          exampleTexts.exampleHowToChange &&
          props.category == 'changePlans'
        ) {
          setExampleTextArray(exampleTexts.exampleHowToChange);
        } else if (
          exampleTexts.exampleNoticeChange &&
          props.category == 'changeSubject'
        ) {
          setExampleTextArray(exampleTexts.exampleNoticeChange);
        }
      }
    }
  };
  useEffect(() => {
    setDescription(props.value);
    setLowerHeader(props.lowerHeader);
    setUpperHeader(props.upperHeader);
    exampleTexts();
  }, [props.visibility]);

  return (
    <BaseModal
      isModalVisible={props.visibility}
      title={upperHeader || ''}
      closeModal={() => props.closeModal()}
      onRequestClose={() => props.closeModal()}
      editableModal={true}
    >
      <Text
        maxFontSizeMultiplier={1.1}
        minimumFontScale={1}
        style={style.lowerHeaderText}
      >
        {lowerHeader}
      </Text>

      {/* Separate area for prefilled plans, when the question has such defined */}
      <View>
        {exampleTextArray.length != 0 && (
          <View>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={style.exampleTopHeaderText}
            >
              {'Valmiita aiheita'}
            </Text>
            <View style={style.exampleContainer}>
              {exampleTextArray.map((text, index) => (
                <TouchableOpacity
                  activeOpacity={0.7}
                  key={index}
                  onPress={() => setDescription(text)}
                >
                  <Text
                    maxFontSizeMultiplier={1.1}
                    minimumFontScale={1}
                    style={style.exampleText}
                  >
                    {text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={style.exampleTopHeaderText}
            >
              {'Vapaa kirjoitus'}
            </Text>
          </View>
        )}
      </View>

      <TextInputField
        title={''}
        value={description}
        textInputProps={{
          onChangeText: (text: string) => setDescription(text),
        }}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        <View style={{ paddingRight: '3%' }}>
          <ButtonWithIcon
            color={Colors.purpleDark}
            onPress={() => props.closeModal()}
            title={'Takaisin'}
          />
        </View>
        <View style={{ paddingLeft: '3%' }}>
          <ButtonWithIcon
            color={Colors.purpleDark}
            onPress={() => props.changePlan(description)}
            title={'Tallenna'}
            disabled={description.length === 0}
          />
        </View>
      </View>
    </BaseModal>
  );
};

const style = StyleSheet.create({
  lowerHeaderText: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    paddingBottom: 30 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    fontSize: 19 * CommonStyles.commonFontRatio,
    color: 'white',
  },
  exampleTopHeaderText: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: 10 * CommonStyles.commonFontRatio,
    paddingBottom: 10 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    fontSize: 19 * CommonStyles.commonFontRatio,
    color: 'white',
  },
  exampleLowerHeaderText: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: 10 * CommonStyles.commonFontRatio,
    paddingBottom: 10 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    fontSize: 19 * CommonStyles.commonFontRatio,
    color: 'white',
  },
  exampleContainer: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: Colors.white,
    borderRadius: 5 * CommonStyles.scalableFontRatio,
    paddingHorizontal: '2%',
    marginBottom: '5%',
  },
  exampleText: {
    fontSize: 18 * CommonStyles.commonFontRatio,
    color: 'white',
    borderRadius: 5 * CommonStyles.scalableFontRatio,
    marginVertical: 5 * CommonStyles.scalableFontRatio,
    paddingVertical: 5 * CommonStyles.scalableFontRatio,
    backgroundColor: Colors.purpleLighter,
    paddingHorizontal: '4%',
  },
});

export default QuestionnaireAddPlanModal;
