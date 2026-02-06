import { ScrollView } from 'react-native-gesture-handler';
import ScrollIndicator, { runIndicator } from './ScrollIndicator';
import React, { type JSX } from 'react';
import { Animated } from 'react-native';
import { type StyleProp, type ViewStyle } from 'react-native';

interface props {
  children: JSX.Element | JSX.Element[];
  indicatorColor?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: ViewStyle;
}

export const ScrollViewWithIndicator = ({
  children,
  style,
  contentContainerStyle,
  indicatorColor,
}: props) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const jumpAnim = React.useRef(new Animated.Value(0)).current;

  const [showIndicator, setShowIndicator] = React.useState(false);
  const [contentSize, setContentSize] = React.useState(0);
  const [scrollViewHeight, setScrollViewHeight] = React.useState(0);

  /* Checks whether scrollView area is smaller than container, e.g there
  is something to scroll. Then enables condition that activates indicator for it. */
  React.useEffect(() => {
    if (scrollViewHeight != 0 && contentSize != 0) {
      scrollViewHeight < contentSize ? setShowIndicator(true) : null;
    }
  }, [scrollViewHeight, contentSize]);

  React.useEffect(() => {
    if (showIndicator) {
      runIndicator(jumpAnim, fadeAnim);
    }
  }, [showIndicator]);

  return (
    <>
      {showIndicator && (
        <ScrollIndicator
          jumpAnim={jumpAnim}
          fadeAnim={fadeAnim}
          color={indicatorColor && indicatorColor}
        />
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        onContentSizeChange={(_, height) => {
          showIndicator ? setShowIndicator(!showIndicator) : null;
          setContentSize(height);
        }}
        onLayout={(e) => {
          setScrollViewHeight(e.nativeEvent.layout.height);
        }}
        style={style}
        contentContainerStyle={contentContainerStyle && contentContainerStyle}
      >
        {children}
      </ScrollView>
    </>
  );
};
