import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { CommonStyles, Colors } from '../../constants';

const styles = StyleSheet.create({
  title: {
    width: '70%',
    alignSelf: 'center',
    fontSize: 19 * CommonStyles.commonFontRatio,
    color: Colors.summaryCyanSmallText,
    marginBottom: 10 * CommonStyles.lineHeight,
    textAlign: 'center',
  },
  change: {
    width: '70%',
    alignSelf: 'center',
    fontSize: 16 * CommonStyles.commonFontRatio,
    marginBottom: 5 * CommonStyles.lineHeight,
  },
});

interface props {
  changeIdenticators: string[];
}

const PlanChangeIdentificationList = ({ changeIdenticators }: props) => {
  return (
    <>
      {changeIdenticators.length > 0 && (
        <View style={{ flex: 1.6 }}>
          <Text style={styles.title}>Huomaat muutoksen näistä asioista</Text>
          <ScrollView>
            {changeIdenticators.map((change) => (
              <Text key={change} style={styles.change}>
                {'\u2022'} {change}
              </Text>
            ))}
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default PlanChangeIdentificationList;
