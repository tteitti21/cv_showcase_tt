// Edit or delete a line in a subplan. Opens when a line on a subplan list is pressed

import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { BaseModal, ButtonWithIcon, TextInputField } from '../common';
import { Colors, CommonStyles } from '../../constants';

interface props {
  changePlan: (v: string | string[]) => void;
  deletePlan: (v: string | string[]) => void;
  visibility: boolean;
  closeModal: () => void;
  value: string;
  upperHeader?: string;
}

const QuestionnaireEditPlanModal = (props: props) => {
  const [description, setDescription] = useState(props.value);
  const [upperHeader, setUpperHeader] = useState(props.upperHeader);

  useEffect(() => {
    setDescription(props.value);
    setUpperHeader(props.upperHeader);
  }, [props.visibility]);

  return (
    <BaseModal
      isModalVisible={props.visibility}
      title={'Muokkaa suunnitelmaa'}
      closeModal={() => props.closeModal()}
      onRequestClose={() => props.closeModal()}
      editableModal={true}
    >
      <Text
        maxFontSizeMultiplier={1.1}
        minimumFontScale={1}
        style={style.headerText}
      >
        {upperHeader}
      </Text>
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
            title={'Poista'}
            color={Colors.purpleDark}
            onPress={() => props.deletePlan(description)}
            style={{ width: 95 * CommonStyles.scalableFontRatio }}
          />
        </View>
        <View style={{ paddingLeft: '3%' }}>
          <ButtonWithIcon
            color={Colors.purpleDark}
            title={'Tallenna'}
            disabled={description.length === 0}
            onPress={() => props.changePlan(description)}
            style={{ width: 95 * CommonStyles.scalableFontRatio }}
          />
        </View>
      </View>
    </BaseModal>
  );
};

const style = StyleSheet.create({
  headerText: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    paddingBottom: 29 * CommonStyles.scalableFontRatio,
    textAlign: 'center',
    fontSize: 19 * CommonStyles.commonFontRatio,
    color: 'white',
  },
});

export default QuestionnaireEditPlanModal;
