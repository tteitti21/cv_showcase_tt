import { View, Animated, ImageBackground, Easing } from 'react-native';
import { Colors, CommonStyles } from '../../constants';

const arrow = require('../../assets/images/selectList/chevronWhite.png');

interface Props {
  jumpAnim: Animated.Value;
  fadeAnim: Animated.Value;
  left?: `${number}%`;
  top?: `${number}%`;
  color?: string;
}

const ScrollIndicator: React.FC<Props> = ({
  jumpAnim,
  fadeAnim,
  left = '90%' as const,
  top = '90%' as const,
  color = '#51ADA8',
}) => {
  return (
    <View pointerEvents="none" style={CommonStyles.scrollCircleIndicatorMask}>
      <Animated.View
        style={[
          CommonStyles.scrollCircleIndicator,
          { opacity: fadeAnim, left, top, backgroundColor: color },
        ]}
      >
        <Animated.View
          style={{
            transform: [{ translateY: jumpAnim }],
          }}
        >
          <ImageBackground
            source={arrow}
            style={CommonStyles.iconAreaStyle}
            imageStyle={{ resizeMode: 'contain' }}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
};

/** Runs the indicators animation sequence with given parameters (jump, fade) */
export const runIndicator = (jump: Animated.Value, fade: Animated.Value) => {
  jump.setValue(0);
  fade.setValue(0);
  Animated.sequence([
    Animated.timing(fade, {
      toValue: 1,
      duration: 2000,
      easing: Easing.cubic,
      useNativeDriver: true,
    }),
    Animated.timing(jump, {
      toValue: 17 * CommonStyles.scalableFontRatio,
      duration: 1000,
      delay: 0,
      useNativeDriver: true,
    }),
    Animated.timing(jump, {
      toValue: -17 * CommonStyles.scalableFontRatio,
      duration: 0,
      useNativeDriver: true,
    }),
    Animated.timing(jump, {
      toValue: 0,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }),
    Animated.timing(fade, {
      toValue: 0,
      duration: 2000,
      easing: Easing.cubic,
      useNativeDriver: true,
    }),
  ]).start();
};
export default ScrollIndicator;
