import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Colors, CommonStyles } from '../../constants/index';
import ShadedButton from '../../components/common/ShadedButton';
import React from 'react';
import Toast from 'react-native-root-toast';
import UserStore from '../../stores/UserStore';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import Checkbox from '../../components/common/Checkbox';
import { ScrollViewWithIndicator } from '../../components/common/ScrollViewWithIndicator';
import type {
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';
import { NavigationContext } from '../../navigation/NavigationContext';
import type { NavigationContextType } from '../../types/Navigation.js';

export const AppInfo = ({
  route,
}: StackScreenProps<StackParamList, 'AppInfo'>) => {
  const text =
    'OmaToimari on mobiilisovellus, joka tukee sinua oman kuntoutumisesi aikana. ' +
    'Voit sen avulla seurata omaa edistymistäsi helpolla ja havainnollisella tavalla.' +
    '\n\n' +
    'Kun olet luonut itsellesi profiilin, voit aloittaa ensimmäisen kartoituksen teon. ' +
    'Kartoituksen tehtyäsi voit tarkastella vastauksiasi myös eri osa-alueittain, ' +
    'mikä helpottaa omien, tärkeimpien kehityskohteiden tunnistamista.' +
    '\n\n' +
    'Kartoituksen jälkeen voit kirjata suunnitelmaasi itsellesi mielekkäitä harjoitteita. ' +
    'OmaToimari tsemppaa ja muistuttaa sitten harjoitteiden toteuttamisesta.' +
    '\n\n' +
    'On tärkeää, että teet kartoituksen uudestaan tietyin väliajoin. ' +
    'Voit milloin tahansa tarkastella ja muuttaa harjoitussuunnitelmaasi ' +
    'tai tarkastella viimeksi antamiasi vastauksia.' +
    '\n\n' +
    'Hyvää kuntoutusta, toivottaa OmaToimari!';

  const { exit, firstShow } = route.params;
  const hypher = new Hypher(finnish);

  /* Exit function, if not given (first time), navigate to key creation */
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();
  const navContext: NavigationContextType = React.useContext(NavigationContext);

  /** During the first time app is opened, hides bottom tab temporarily and reactivates it afterwards */
  useFocusEffect(
    React.useCallback(() => {
      if (firstShow) navContext?.setFirstOpen(true);
      return () => {
        if (firstShow) navContext?.setFirstOpen(false);
      };
    }, [])
  );

  const eFunction = exit
    ? navigation.goBack
    : () => {
        navigation.navigate('KeyCreationScreen');
      };

  /* Privacy policy states */
  const [policyAccepted, setPolicyAccepted] = React.useState<boolean>(false);
  const policyAcceptUpdated = React.useRef(false);
  const [policyOpened, setpolicyOpened] = React.useState<boolean>(false);
  const [showVideo, setShowVideo] = React.useState<boolean>(false);

  /* Load policy acceptance */
  React.useEffect(() => {
    UserStore.getPrivacyPolicyAccepted().then(setPolicyAccepted);
  }, []);

  /* Save policy acceptance if it has been changed */
  React.useEffect(() => {
    if (policyAcceptUpdated.current)
      UserStore.setPrivacyPolicyAccepter(policyAccepted);
  }, [policyAccepted]);

  return (
    <View style={styles.wrap}>
      <View style={{ flex: 0.12 }}></View>

      {/* Title */}
      <View style={styles.titleWrap}>
        <Text
          maxFontSizeMultiplier={1.1}
          minimumFontScale={1}
          style={styles.title}
        >
          OmaToimari
        </Text>
      </View>

      {/* Main text in wrapper */}
      <View style={styles.textWrap}>
        <ScrollViewWithIndicator>
          <Text android_hyphenationFrequency="full" style={styles.text}>
            {hypher.hyphenateText(text)}
          </Text>
        </ScrollViewWithIndicator>
      </View>

      {/* Privacy policy row, Links */}
      <View style={styles.privacyPolicyWrap}>
        <TouchableOpacity
          onPress={() => {
            setpolicyOpened(true);
            Toast.show('Linkki ei ole käytettävissä', {
              position: Toast.positions.CENTER,
            });
            //Linking.openURL('https://placeholder.fi');
          }}
        >
          <Text style={styles.privacyPolicy}>{'Tietosuojaseloste'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            Toast.show('Linkki ei ole käytettävissä', {
              position: Toast.positions.CENTER,
            });
            //Linking.openURL('https://placeholder.fi');
          }}
        >
          <Text style={styles.privacyPolicy}>{'Saavutettavuusseloste'}</Text>
        </TouchableOpacity>

        {/*Checkbox */}
        {firstShow && (
          <Checkbox
            value={policyAccepted}
            disabled={false} //!policyOpened
            disabledFunction={() =>
              Toast.show('Lue ensin tietosuojaseloste', {
                position: Toast.positions.CENTER,
              })
            }
            onValueChange={(v: boolean) => {
              policyAcceptUpdated.current = true;
              setPolicyAccepted(v);
            }}
            boxStyle={styles.checkbox}
            checkMarkColor="cyan"
          />
        )}
        {/* Bottom button (exit) */}
        <ShadedButton
          text={firstShow ? 'Seuraava' : 'Takaisin'}
          onPress={() => {
            if (!firstShow) {
              eFunction();
              return;
            }
            if (false) {
              //!policyAccepted
              Toast.show('Sinun on ensin hyväksyttävä tietosuojaseloste', {
                position: Toast.positions.CENTER,
              });
              return;
            }
            eFunction();
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'space-between',
    width: '85%',
    alignSelf: 'center',
    flexDirection: 'column',
  },
  titleWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.13,
  },
  iconStyle: {
    alignSelf: 'center',
    width: 20 * CommonStyles.scalableFontRatio,
    height: 20 * CommonStyles.scalableFontRatio,
    left: 3 * CommonStyles.scalableFontRatio,
    transform: [{ scale: 0.67 }, { rotate: '180deg' }],
  },
  title: {
    fontSize: 26 * CommonStyles.commonFontRatio,
    color: Colors.logoColor,
  },
  textWrap: {
    flex: 0.85,
    marginTop: 20 * CommonStyles.scalableFontRatio,
  },
  text: {
    lineHeight: 22 * CommonStyles.lineHeight,
    fontSize: 15 * CommonStyles.commonFontRatio,
    textAlign: 'center',
  },
  privacyPolicyWrap: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    flex: 0.75,
  },
  privacyPolicy: {
    fontSize: 17 * CommonStyles.commonFontRatio,
    color: Colors.blue,
    textDecorationLine: 'underline',
  },
  checkbox: {
    height: 30 * CommonStyles.scalableFontRatio,
    width: 30 * CommonStyles.scalableFontRatio,
  },
});
