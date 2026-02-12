import React, { useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import ProgressBarButton from '../../components/Questionnaire/ProgressBarButton';
import { Colors, CommonStyles } from '../../constants';
import { LogoCommon } from '../../components/common';
import UserStore from '../../stores/UserStore';
import AuthStore from '../../stores/AuthStore';
import practiceStore from '../../stores/practiceStore';
import planStore from '../../stores/planStore';
import QuestionnaireStore from '../../stores/QuestionnaireStore';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

function ProfileScreen() {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  /* Header title and logo */
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <LogoCommon icon={'profile'} />,
    });
  }, []);

  const [image, setImage] = React.useState<string | null>(null);
  const [unitName, setUnitName] = React.useState<string | null>(null);
  const [practices, setPractices] = React.useState<{
    yesterDay: string;
    lastWeek: string;
    allTime: number;
  } | null>(null);
  const [lastActive, setLastActive] = React.useState<string | null>(null);
  const [weeksActive, setWeeksActive] = React.useState<number | null>(0);

  React.useEffect(() => {
    Promise.all([planStore.initialize(), UserStore.setWeeksActive()]).then(
      () => {
        setImage(UserStore.image);
        setUnitName(UserStore.unitName);
        setLastActive(UserStore.lastActive);
        setPractices({
          yesterDay: practiceStore.lastTimePractices(),
          lastWeek: practiceStore.lastWeek(),
          allTime: practiceStore.totalPoints || 0,
        });
        setWeeksActive(UserStore.weeksActive);
      }
    );
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
    });
    if (result.canceled) {
      return;
    }
    UserStore.setImage(result.assets[0]?.uri as string);
    setImage(result.assets[0]?.uri as string);
  };

  const showAlert = () => {
    Alert.alert(
      'Haluatko varmasti poistaa profiilin?',
      'Kaikki profiilin tiedot poistetaan puhelimesta ja tietokannasta, eikä niitä ole sen jälkeen' +
        ' enää mahdollista palauttaa',
      [
        { text: 'Takaisin', style: 'cancel' },
        {
          text: 'Poista',
          style: 'default',
          onPress: async () => {
            try {
              await planStore.cancelAllNotifications();
              await AuthStore.deleteUser();
              await QuestionnaireStore.deleteUserData();
              navigation.navigate('KeyCreationScreen');
            } catch (error) {
              Alert.alert('Virhe', 'Käyttäjän poistaminen epäonnistui.');
            }
          },
        },
      ]
    );
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        paddingBottom: 8 * CommonStyles.scalableFontRatio,
      }}
    >
      <View style={{ flex: 0.1 }}></View>
      <View style={{ flex: 1, flexDirection: 'column' }}>
        {/* Gamification */}
        <View style={styles.gamificationWrapperStyle}>
          <View style={styles.profilePictureStyle}>
            <TouchableOpacity
              style={styles.imageContainer}
              onPress={() => {
                pickImage();
              }}
            >
              {image ? (
                <Image source={{ uri: image }} style={styles.imageStyle} />
              ) : (
                <Text style={styles.profilePicturePlaceholder}>Valokuva</Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.gamificationWrapperStyleBottom}>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={styles.textStyle}
            >
              Viikkoja aktiivisena
            </Text>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={[
                styles.textStyle,
                { marginTop: 5 * CommonStyles.scalableFontRatio },
              ]}
            >
              {weeksActive}
            </Text>
            <Text
              maxFontSizeMultiplier={1.1}
              minimumFontScale={1}
              style={styles.textStyle}
            >
              Viimeksi aktiivinen
            </Text>
            {lastActive ? (
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={[
                  styles.textStyle,
                  { marginTop: 5 * CommonStyles.scalableFontRatio },
                ]}
              >
                {lastActive}
              </Text>
            ) : (
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={[
                  styles.textStyle,
                  { marginTop: 5 * CommonStyles.scalableFontRatio },
                ]}
              >
                Tietoa ei ole saatavilla
              </Text>
            )}
          </View>
        </View>

        <View style={styles.practiceContainer}>
          <Text
            maxFontSizeMultiplier={1.1}
            minimumFontScale={1}
            style={styles.practiceContainerHeader}
          >
            Harjoituksia suoritettu
          </Text>

          <View style={styles.practiceContainerRowStyle}>
            <View style={styles.practiceContainerStyles}>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.textStyleDark}
              >
                Eilen
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.textStyleDark}
              >{`${practices ? practices.yesterDay : '...'}`}</Text>
            </View>
            <View style={styles.practiceContainerStyles}>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.textStyleDark}
              >
                Viikon aikana
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.textStyleDark}
              >{`${practices ? practices.lastWeek : '...'}`}</Text>
            </View>
            <View style={styles.practiceContainerStyles}>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.textStyleDark}
              >
                Yhteensä
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                minimumFontScale={1}
                style={styles.textStyleDark}
              >{`${practices ? practices.allTime : '...'}`}</Text>
            </View>
          </View>
        </View>

        {/* User info */}
        <View
          style={[
            styles.userInfoWrapperStyle,
            { flex: 1.2, flexDirection: 'column' },
          ]}
        >
          <View style={{ flex: 0.03 }}></View>
          <View style={{ flex: 0.97, justifyContent: 'flex-end' }}>
            <ProgressBarButton
              title={unitName || 'Liity järjestöön'}
              onPress={() => navigation.navigate('EnrollScreen')}
            />
          </View>
          <View style={{ flex: 0.3, justifyContent: 'center' }}>
            <TouchableOpacity onPress={() => showAlert()}>
              <Text
                maxFontSizeMultiplier={1}
                minimumFontScale={1}
                style={{
                  color: '#235e5b',
                  fontSize: 12 * CommonStyles.commonFontRatio,
                  textAlign: 'center',
                  textDecorationLine: 'underline',
                  opacity: 0.9,
                }}
              >
                Poista profiili
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    width: 140 * Math.pow(CommonStyles.scalableFontRatio, 0.6),
    height: 140 * Math.pow(CommonStyles.scalableFontRatio, 0.6),
    borderRadius: 70 * Math.pow(CommonStyles.scalableFontRatio, 0.6),
    borderWidth: 8 * Math.pow(CommonStyles.scalableFontRatio, 0.6),
    borderColor: '#735893',
    backgroundColor: 'white',
    top: '-50%',
  },
  imageStyle: {
    width: 124 * Math.pow(CommonStyles.scalableFontRatio, 0.6),
    aspectRatio: 1,
    borderRadius: 62 * Math.pow(CommonStyles.scalableFontRatio, 0.6),
  },
  profilePicturePlaceholder: {
    alignSelf: 'center',
    fontSize: 15 * CommonStyles.commonFontRatio,
  },
  profilePictureStyle: {
    alignSelf: 'center',
  },
  gamificationWrapperStyle: {
    flexDirection: 'column',
    marginTop:
      CommonStyles.screenHeight *
      0.095 *
      Math.sqrt(CommonStyles.heighToWidthRatio),
    marginBottom:
      CommonStyles.screenHeight *
      0.015 *
      Math.sqrt(CommonStyles.scalableFontRatio),
    backgroundColor: '#8b85a7',
  },
  gamificationWrapperStyleBottom: {
    top: '-25%',
    marginBottom: -35 * CommonStyles.scalableFontRatio,
    alignItems: 'center',
  },
  practiceContainerRowStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-evenly',
    marginBottom:
      CommonStyles.screenHeight *
      0.013 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.1),
  },
  practiceContainer: {
    backgroundColor: '#b6b3c8',
  },
  practiceContainerStyles: {
    paddingVertical: 7 * Number(CommonStyles.scalableFontRatio),
    alignItems: 'center',
    flex: 1,
  },
  practiceContainerHeader: {
    textAlign: 'center',
    marginBottom:
      CommonStyles.screenHeight *
      0.015 *
      Math.pow(CommonStyles.heighToWidthRatio, 0.1),
    marginTop: 19 * CommonStyles.scalableFontRatio,
    fontSize: 17 * CommonStyles.commonFontRatio,
    color: '#2a635c',
  },
  textStyle: {
    fontSize: 16 * CommonStyles.commonFontRatio,
    color: Colors.white,
    fontWeight: '500',
  },
  textStyleDark: {
    fontSize: 16 * CommonStyles.commonFontRatio,
    marginTop: '-2%',
    color: '#2a635c',
    letterSpacing: -0.3,
  },
  userInfoWrapperStyle: {
    alignSelf: 'center',
    justifyContent: 'center',
  },
});

export default ProfileScreen;
