/* Screen to display information and link of one category from the databank */
import React, { useEffect, type JSX } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LogoCommon } from '../../components/common';
import databankStyles from '../../components/databank/DatabankStyles';
import ProgressBarButton from '../../components/Questionnaire/ProgressBarButton';
import Topic from '../../components/databank/Topic';
import DatabankCardStore from '../../stores/DatabankCardStore';
import type { DatabankCard } from '../../types/DataBank';
import type {
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';
import type { StackParamList } from '../../types/Navigation';

const DatabankSingleScreen = ({
  route: {
    params: { category },
  },
}: StackScreenProps<StackParamList, 'DatabankSingleScreen'>): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<StackParamList>>();

  /* Header title, sub-title and logo */
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <LogoCommon
          icon={
            category === 'Arjenhallinta'
              ? 'everydaycontrol'
              : category === 'Fyysinen terveys'
                ? 'health'
                : category === 'Henkinen hyvinvointi'
                  ? 'mentality'
                  : category === 'Talous ja palvelut'
                    ? 'finance'
                    : category === 'Suoriutuminen'
                      ? 'performance'
                      : category === 'Sosiaaliset suhteet'
                        ? 'social'
                        : 'databank'
          }
        />
      ),
    });
  }, []);

  const getTopic = ({ category }: { category: string }) => {
    let cards: DatabankCard[] = [];
    switch (category) {
      case 'Arjenhallinta':
        cards = DatabankCardStore.everydayLifeCards;
        break;
      case 'Fyysinen terveys':
        cards = DatabankCardStore.healthCards;
        break;
      case 'Henkinen hyvinvointi':
        cards = DatabankCardStore.mentalHealthCards;
        break;
      case 'Talous ja palvelut':
        cards = DatabankCardStore.financeCards;
        break;
      case 'Suoriutuminen':
        cards = DatabankCardStore.performanceCards;
        break;
      case 'Sosiaaliset suhteet':
        cards = DatabankCardStore.socialLifeCards;
        break;
    }
    return <Topic cards={cards} topic={category} />;
  };

  /** Navigates back to menu */
  const ButtonComponent = () => {
    const navigation = useNavigation<StackNavigationProp<StackParamList>>();

    return (
      <View style={[databankStyles.buttonContainer, { flex: 0.2 }]}>
        <ProgressBarButton
          title={'Valikkoon'}
          onPress={() => navigation.navigate('DatabankMainScreen')}
        />
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 0.4, justifyContent: 'center' }}>
        <Text
          maxFontSizeMultiplier={1}
          minimumFontScale={1}
          style={databankStyles.titleTextStyle}
        >
          {category}
        </Text>
      </View>
      <SafeAreaView style={styles.container}>
        {getTopic({ category })}
      </SafeAreaView>
      <ButtonComponent />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    display: 'flex',
    flex: 1.1,
  },
});

export default DatabankSingleScreen;
