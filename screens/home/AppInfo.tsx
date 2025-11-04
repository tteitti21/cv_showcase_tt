import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import ShadedButton from '../../components/common/ShadedButton';
import React from 'react';
import Toast from 'react-native-root-toast';
import UserStore from '../../stores/UserStore';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import Checkbox from '../../components/common/Checkbox';
import { ScrollViewWithIndicator } from '../../components/common/ScrollViewWithIndicator';
import { StackScreenProps } from '@react-navigation/stack';
import { StackParamList } from '../../types/Navigation';
import { NavigationContext } from '../../navigation/NavigationContext';
import YoutubePlayer from 'react-native-youtube-iframe';

export const AppInfo = ({
  route,
}: StackScreenProps<StackParamList, 'AppInfo'>) => {
  const text =
    'KIDE –sovellus auttaa sinua seuraamaan hoitosi kulkua ja osallistumaan sen suunnitteluun. ' +
    'Mittarit antavat tietoa hoidon edistymisestä. Mittausten pohjalta suunnittelette yhdessä ' +
    'ammattilaisen kanssa sinulle sopivat harjoitukset, jotka auttavat saavuttamaan hoidolle asetetut tavoitteet.';

  const { exit, firstShow } = route.params;
  const hypher = new Hypher(finnish);

  /* Exit function, if not given (first time), navigate to key creation */
  const navigation = useNavigation();
  const navContext = React.useContext(NavigationContext);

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
          extraButtonProps={{ rippleColor: Colors.white, exclusive: true }}
          onPress={() => {
            setpolicyOpened(true);
            Linking.openURL('https://omatoimari.fi/data-privacy-mobile');
          }}
        >
          <Text style={styles.privacyPolicy}>{'Tietosuojaseloste'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          extraButtonProps={{ rippleColor: Colors.white, exclusive: true }}
          onPress={() => {
            Linking.openURL('https://omatoimari.fi/accessibility-statement');
          }}
        >
          <Text style={styles.privacyPolicy}>{'Saavutettavuusseloste'}</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity extraButtonProps={{rippleColor: Colors.white, exclusive: true}} style={{flexDirection: 'row'}}
              onPress={() => {
                setShowVideo(true)
              }} >
              <Text style={styles.privacyPolicy}>{"Opasvideo"}</Text>
              <Image source={require("../../assets/images/icons/triangle.png")} style={styles.iconStyle}/> 
            </TouchableOpacity> */}

        {/*Checkbox */}
        {firstShow && (
          <Checkbox
            value={policyAccepted}
            disabled={!policyOpened}
            disabledFunction={() =>
              Toast.show('Lue ensin tietosuojaseloste', {
                position: Toast.positions.CENTER,
              })
            }
            onValueChange={(v) => {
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
            if (!policyAccepted) {
              Toast.show('Sinun on ensin hyväksyttävä tietosuojaseloste', {
                position: Toast.positions.CENTER,
              });
              return;
            }
            eFunction();
          }}
        />
      </View>
      {/* {showVideo && (
              <View style={{backgroundColor: Colors.white, 
              height: '100%', alignSelf: 'center', justifyContent: 'center', position: 'absolute'}}>
                <YoutubePlayer
                    height={(CommonStyles.screenHeight / 16) * 9}
                    width={CommonStyles.screenWidth}
                    play={showVideo ? true : false}
                    videoId={'NzkZzC61y-Q'}
                />
                <View style={{bottom: 30 * CommonStyles.scalableFontRatio, position: 'absolute', alignSelf: 'center'}}>
                  <ShadedButton text={'Sulje'} onPress={() => setShowVideo(false)}/>
                </View>
            </View>
            )} */}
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
