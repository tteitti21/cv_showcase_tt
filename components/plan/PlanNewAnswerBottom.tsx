import React from 'react';
import { StyleSheet, View } from 'react-native';
import PlanChangeIdentificationList from './PlanChangeIdentificationList';
import ShadedButton from '../common/ShadedButton';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
});

interface props {
  changeIdenticators: string[];
  onPress: () => void;
}

const PlanNewAnswerBottom = ({ changeIdenticators, onPress }: props) => {
  return (
    <View pointerEvents="box-none" style={[styles.container, { flex: 1 }]}>
      <View pointerEvents="none" style={{ flex: 4.1 }}></View>
      <PlanChangeIdentificationList changeIdenticators={changeIdenticators} />
      <View
        pointerEvents="auto"
        style={{ flex: 0.7, justifyContent: 'center' }}
      >
        <ShadedButton text="Tallenna" onPress={onPress} />
      </View>
    </View>
  );
};

export default PlanNewAnswerBottom;
