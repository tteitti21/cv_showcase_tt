import React, { useState } from 'react';
import { StyleSheet, Alert, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  BaseModal,
  ButtonWithIcon,
  TextInputField,
} from '../../components/common';
import { CommonStyles } from '../../constants';
import { Colors } from '../../constants';
import AuthStore from '../../stores/AuthStore';
import apiAgent from '../../api/apiAgent';
import UserStore from '../../stores/UserStore';
import type { OrganizationData } from '../../types/User';
import { ScrollViewWithIndicator } from '../../components/common/ScrollViewWithIndicator';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const EnrollScreen = () => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  const [info, setInfo] = React.useState<boolean>(true);
  const infoText =
    'Seuraavaksi sinulta kysytään järjestön liittymisavainta. Avain on 6-numeroinen yhdistelmä, jonka saat pyytämällä sitä järjestösi edustajalta, esimerkiksi tukihenkilöltäsi. Liittyminen ei ole pakollista, mutta se tarjoaa järjestöllesi hyödyllistä keskiarvotietoa kartoitusten tuloksista. Järjestösi ei pysty näkemään mitään henkilökohtaista tietoasi, eikä yksittäisiä vastauksiasi.';
  const [orgCode, setOrgCode] = useState<null | string>(null);

  /** Uses organization code to enroll and saves the data to the devices memory.
   Finally loads the data and sets it to the current runtime. */
  const enrollToOrganization = async () => {
    const response = await apiAgent.Organization.getSingleOrganizationNames(
      orgCode
    ).catch((e) => {
      Alert.alert('Virhe', `${e}`);
    });

    if (response) {
      const message = `Liitytäänkö järjestöön\n${response.name}?`;
      Alert.alert('Vahvista', message, [
        {
          text: 'Takaisin',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Liity',
          onPress: () => {
            closingSequence(response);
          },
          style: 'destructive',
        },
      ]);
    }
  };

  /** Skips enrolling and saves the null-data to the devices memory.
   Finally loads the data and sets it to the current runtime. */
  const skipEnrolling = async () => {
    const message =
      `Ohitetaanko järjestöön liittyminen?\n` +
      'Voit liittyä myöhemmin Profiilinäkymästä.';
    Alert.alert('Vahvista', message, [
      {
        text: 'Takaisin',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => {
          UserStore.enrollment = false;
          navigation.reset({ index: 0, routes: [{ name: 'MainMenuScreen' }] });
        },
        style: 'destructive',
      },
    ]);
  };

  /** Calls the relevant functions and navigation after closing 
   the screen. */
  const closingSequence = async (response: OrganizationData) => {
    try {
      await AuthStore.changeUnit(orgCode as string);
      UserStore.setUnitName(response.name);
      navigation.reset({ index: 0, routes: [{ name: 'MainMenuScreen' }] });
    } catch (e) {
      Alert.alert(
        'Yhteyttä ei voitu muodostaa',
        'Tarkista verkkoasetukset ja yritä sitten uudelleen.'
      );
      console.log(`${e}`);
    }
  };

  return info ? (
    <BaseModal
      isModalVisible
      title="Järjestöön liittyminen"
      closeModal={() => {
        setInfo(false);
      }}
      onRequestClose={() => (UserStore.enrollment ? null : navigation.goBack())}
    >
      <View style={style.textWrap}>
        <ScrollViewWithIndicator indicatorColor={Colors.purpleDark}>
          <Text style={style.textStyle}>{infoText}</Text>
        </ScrollViewWithIndicator>
      </View>
      <View style={style.buttonWrap}>
        <ButtonWithIcon
          color={Colors.purpleDark}
          title="OK"
          onPress={() => {
            setInfo(false);
          }}
        />
      </View>
    </BaseModal>
  ) : (
    <BaseModal
      isModalVisible={true}
      title={'Lisää organisaation liittymiskoodi'}
      closeModal={() => {
        if (!UserStore.anonKey) skipEnrolling();
        else navigation.goBack();
      }}
      closeIcon={!!UserStore.anonKey && !UserStore.enrollment}
    >
      <TextInputField
        title=""
        value={orgCode ? orgCode : undefined}
        textInputProps={{
          onChangeText: (text: string) =>
            setOrgCode(text.replace(/[^0-9]/g, '')),
          keyboardType: 'numeric',
          maxLength: 6,
        }}
      />

      <ButtonWithIcon
        style={{ flexDirection: 'row' }}
        color={Colors.purpleDark}
        title={'Liity'}
        // TODO, restore when backend has been implemented
        //disabled={ orgCode === null || orgCode.length === 0 }
        disabled={true}
        onPress={() => {
          enrollToOrganization();
        }}
      />
      {UserStore.enrollment ? (
        <ButtonWithIcon
          style={{ flexDirection: 'row' }}
          color={Colors.purpleDark}
          title={'Ohita'}
          onPress={() => {
            skipEnrolling();
          }}
        />
      ) : (
        <></>
      )}
    </BaseModal>
  );
};

const style = StyleSheet.create({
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

export default EnrollScreen;
