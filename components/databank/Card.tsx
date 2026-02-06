import { View, Text, ImageBackground } from 'react-native';
import type { ViewStyle } from 'react-native';
import databankStyles from './DatabankStyles';
import { CommonStyles } from '../../constants';
import type { DatabankCard } from '../../types/DataBank';
import React from 'react';
import Hypher from 'hypher';
import finnish from 'hyphenation.fi';
import { ScrollViewWithIndicator } from '../common/ScrollViewWithIndicator';

export type Props = {
  card: DatabankCard;
  topic: string;
  cardStyle: ViewStyle | ViewStyle[];
};

export type PropsBorder = {
  topic: string;
};

// Needed to dynamically create image source path using static require
const imageSource = (topic: string) => {
  switch (topic) {
    case 'Arjenhallinta':
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Control2.png');
      else return require('./borders/Control1.png');
    case 'Fyysinen terveys':
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Physical2.png');
      else return require('./borders/Physical1.png');
    case 'Henkinen hyvinvointi':
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Mental2.png');
      else return require('./borders/Mental1.png');
    case 'Talous ja palvelut':
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Finances2.png');
      else return require('./borders/Finances1.png');
    case 'Suoriutuminen':
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Performance2.png');
      else return require('./borders/Performance1.png');
    case 'Sosiaaliset suhteet':
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Social2.png');
      else return require('./borders/Social1.png');
    default:
      if (CommonStyles.heighToWidthRatio < 1.517)
        return require('./borders/Social2.png');
      else return require('./borders/Social1.png');
  }
};

const TopPattern: React.FC<PropsBorder> = ({ topic }) => {
  return (
    <View style={databankStyles.topPattern}>
      <ImageBackground
        source={imageSource(topic)}
        style={databankStyles.imageBackgroundTop}
        imageStyle={{ resizeMode: 'contain' }}
      />
    </View>
  );
};

const BottomPattern: React.FC<PropsBorder> = ({ topic }) => {
  return (
    <View style={databankStyles.bottomPattern}>
      <ImageBackground
        source={imageSource(topic)}
        style={databankStyles.imageBackgroundBottom}
        imageStyle={{ resizeMode: 'contain' }}
      />
    </View>
  );
};

const Card: React.FC<Props> = ({
  card,
  topic,
  cardStyle = databankStyles.card,
}) => {
  const hypher = new Hypher(finnish);

  return (
    <View style={cardStyle}>
      <TopPattern topic={topic} />
      <View style={databankStyles.cardContent}>
        <ScrollViewWithIndicator>
          <View style={{ paddingVertical: '10%' }}>
            {card.title ? (
              <Text
                maxFontSizeMultiplier={1.1}
                style={databankStyles.cardHeader}
              >
                {card.title}
              </Text>
            ) : null}
            <Text
              android_hyphenationFrequency="full"
              style={databankStyles.cardText}
            >
              {hypher.hyphenateText(card.text)}
            </Text>
          </View>
        </ScrollViewWithIndicator>
      </View>
      <BottomPattern topic={topic} />
    </View>
  );
};

export default Card;
