import React, { useEffect, useState } from 'react';
import { ScrollView, Dimensions } from 'react-native';
import type { ViewStyle } from 'react-native';
import type { DatabankCard } from '../../types/DataBank';
import Card from './Card';
import databankStyles from './DatabankStyles';

export type Props = {
  cards: DatabankCard[];
  topic: string;
};

const Topic: React.FC<Props> = (props) => {
  const { width } = Dimensions.get('window');

  const [cards, setCards] = useState<DatabankCard[]>([]);
  const [topic, setTopic] = useState<string>('');

  useEffect(() => {
    setCards(props.cards);
    setTopic(props.topic);
  }, []);

  return (
    <ScrollView
      horizontal={true}
      decelerationRate={0}
      snapToInterval={width * 0.85}
      snapToAlignment={'center'}
      contentInset={{
        top: 0,
        left: 30,
        bottom: 0,
        right: 30,
      }}
    >
      {cards.map((card, index) => {
        let cardStyle: ViewStyle | ViewStyle[] = databankStyles.card;
        if (index === 0)
          cardStyle = [databankStyles.card, databankStyles.cardFirst];
        else if (index === cards.length - 1)
          cardStyle = [databankStyles.card, databankStyles.cardLast];
        return (
          <Card key={card.id} card={card} topic={topic} cardStyle={cardStyle} />
        );
      })}
    </ScrollView>
  );
};

export default Topic;
