import React, { useRef } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import type {
  DetailedOldAnswer,
  OldAnswer,
  QuestionWithAnswer,
} from '../../types/Questionnaire';
import { ButtonWithIcon } from '../common';
import moment from 'moment';

interface props {
  infoCategoryData: QuestionWithAnswer | { id: number; question: string };
}

const QuestionnaireHistoryList = (props: props) => {
  const dataArr = useRef<DetailedOldAnswer[]>([]);
  if (QuestionnaireStore.savedDataAllAnswers.length != 0) {
    dataArr.current = QuestionnaireStore.savedDataAllAnswers
      .find((e) => e.questionId === props.infoCategoryData.id)
      ?.answers.map((element: DetailedOldAnswer | OldAnswer) => element)
      .reverse() as DetailedOldAnswer[];
  }

  /** Returns month.day.year */
  const formattedDate = (date: string, specific: boolean = false): string => {
    const dateObj = new Date(date);
    return (
      `${dateObj.getDate()}.${dateObj.getMonth() + 1}.${dateObj.getFullYear()}` +
      `${specific ? '  ' : ''}${specific ? moment(date).format('HH:mm') : ''}`
    );
  };

  return (
    <>
      {dataArr.current.length != 0 ? (
        <View style={style.chartContainer}>
          <Text style={style.subTitleStyle}>
            HISTORIA: {props.infoCategoryData.question}
          </Text>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View style={{ flex: 0.1 }}></View>
            <View
              style={{
                flex: 0.3,
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Text
                maxFontSizeMultiplier={1.2}
                minimumFontScale={1}
                style={[
                  style.listTextStyle,
                  { paddingBottom: 2 * CommonStyles.scalableFontRatio },
                ]}
              >
                Vastaus
              </Text>
              {dataArr.current.map((e, i) => (
                <View style={style.listTextContainer} key={i}>
                  <Text
                    maxFontSizeMultiplier={1.2}
                    minimumFontScale={1}
                    style={style.listTextStyle}
                  >{`${e.answer}`}</Text>
                </View>
              ))}
            </View>
            <View style={{ flex: 0.04 }}></View>
            <View
              style={{
                flex: 0.34,
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Text
                maxFontSizeMultiplier={1.2}
                minimumFontScale={1}
                style={[
                  style.listTextStyle,
                  { paddingBottom: 2 * CommonStyles.scalableFontRatio },
                ]}
              >
                Päivämäärä
              </Text>
              {dataArr.current.map((e, i) => (
                <View style={style.listTextContainer} key={i}>
                  <Text
                    maxFontSizeMultiplier={1.2}
                    minimumFontScale={1}
                    style={style.listTextStyle}
                  >{`${formattedDate(e.createdAt)}`}</Text>
                </View>
              ))}
            </View>
            <View style={{ flex: 0.05 }}></View>
            <View
              style={{
                flex: 0.3,
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Text
                maxFontSizeMultiplier={1.2}
                minimumFontScale={1}
                style={[
                  style.listTextStyle,
                  { paddingBottom: 2 * CommonStyles.scalableFontRatio },
                ]}
              >
                Lisätiedot
              </Text>
              {dataArr.current.map((e, i) => (
                <ButtonWithIcon
                  key={i}
                  color={Colors.purpleLight}
                  title="Lisää"
                  style={style.buttonStyle}
                  textStyle={style.Buttontext}
                  onPress={() =>
                    Alert.alert(
                      `${formattedDate(e.createdAt, true)}`,
                      `Järjestö: ${e.organization ? e.organization.name : 'Ei asetettu'}\n` +
                        `Yksikkö: ${e.suborganization ? e.suborganization.name : 'Ei asetettu'}\n` +
                        `Vastaus: ${e.answer}\n` +
                        `Tyyppi: ${e.type == 'kartoitus' ? 'Kokonaiskartoitus' : 'Seurantakartoitus'}`
                    )
                  }
                />
              ))}
            </View>
            <View style={{ flex: 0.1 }}></View>
          </View>
        </View>
      ) : (
        <></>
      )}
    </>
  );
};

const style = StyleSheet.create({
  chartContainer: {
    alignItems: 'center',
    paddingBottom: 15 * CommonStyles.scalableFontRatio,
  },
  subTitleStyle: {
    paddingBottom: 15 * CommonStyles.scalableFontRatio,
    fontSize: 16 * CommonStyles.commonFontRatio,
    textAlign: 'center',
    marginTop: '10%',
    marginLeft: '10%',
    marginRight: '10%',
  },
  listTextContainer: {
    borderWidth: 2 * CommonStyles.scalableFontRatio,
    height: 27.5 * CommonStyles.scalableFontRatio,
    borderColor: 'white',
    justifyContent: 'center',
  },
  listTextStyle: {
    textAlign: 'center',
    justifyContent: 'center',
    fontSize: 16 * CommonStyles.commonFontRatio,
    borderRadius: 8 * CommonStyles.scalableFontRatio,
  },
  buttonStyle: {
    height: 27.5 * CommonStyles.scalableFontRatio,
    justifyContent: 'center',
    borderWidth: 2 * CommonStyles.scalableFontRatio,
    borderColor: Colors.white,
    borderRadius: 8 * CommonStyles.scalableFontRatio,
    width: '80%',
    alignSelf: 'center',
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginBottom: 0,
    marginTop: 0,
  },
  Buttontext: {
    fontSize: 15.5 * CommonStyles.commonFontRatio,
    color: Colors.white,
    textAlign: 'center',
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
});

export default QuestionnaireHistoryList;
