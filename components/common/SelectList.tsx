/**
 MIT License

Copyright (c) 2022 danish1658

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

Note. Stripped and modified version of the original code.
 */
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { Colors, CommonStyles } from '../../constants';
import type { ViewStyle } from 'react-native';

interface SelectListProps {
  setSelected: Function;
  placeholder?: string;
  dropdownStyles?: ViewStyle;
  dropdownItemStyles?: ViewStyle;
  data: Array<{}>;
  onSelect?: () => void;
  dropdownShown?: boolean;
  resetdropShown?: React.Dispatch<React.SetStateAction<boolean>>;
  resetState?: boolean;
  boxStyle?: ViewStyle;
  setDayShown?: React.Dispatch<React.SetStateAction<boolean>>;
  setMonthShown?: React.Dispatch<React.SetStateAction<boolean>>;
  setYearShown?: React.Dispatch<React.SetStateAction<boolean>>;
  dayState?: boolean;
  monthState?: boolean;
  yearState?: boolean;
  reverseData?: boolean;
}

type L1Keys = { key?: any; value?: any; disabled?: boolean | undefined };

const SelectList: React.FC<SelectListProps> = ({
  setSelected,
  placeholder,
  dropdownStyles,
  dropdownItemStyles,
  data,
  onSelect = () => {},
  dropdownShown = false,
  resetdropShown,
  resetState,
  boxStyle,
  setDayShown,
  setMonthShown,
  setYearShown,
  dayState,
  monthState,
  yearState,
  reverseData,
}) => {
  const [_firstRender, _setFirstRender] = React.useState<boolean>(true);
  const [dropdown, setDropdown] = React.useState<boolean>(dropdownShown);
  const [selectedval, setSelectedVal] = React.useState<any>('');
  const [height, setHeight] = React.useState<number>(
    200 * CommonStyles.scalableFontRatio
  );
  const animatedvalue = React.useRef(new Animated.Value(0)).current;
  const [filtereddata, setFilteredData] = React.useState(data);

  const slidedown = () => {
    setDropdown(true);
    resetdropShown ? resetdropShown(true) : null;
    dayState == true && setDayShown ? setDayShown(false) : null;
    monthState == true && setMonthShown ? setMonthShown(false) : null;
    yearState == true && setYearShown ? setYearShown(false) : null;

    Animated.timing(animatedvalue, {
      toValue: height,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };
  const slideup = () => {
    Animated.timing(animatedvalue, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start(() => setDropdown(false));
  };

  React.useEffect(() => {
    reverseData ? setFilteredData(data.reverse()) : setFilteredData(data);
  }, [data]);

  React.useEffect(() => {
    setSelectedVal('');
  }, [resetState]);

  React.useEffect(() => {
    if (_firstRender) {
      _setFirstRender(false);
      return;
    }
    onSelect();
  }, [selectedval]);

  React.useEffect(() => {
    if (!_firstRender) {
      if (dropdownShown) slidedown();
      else slideup();
    }
  }, [dropdownShown]);

  return (
    <View>
      <TouchableOpacity
        style={[styles.wrapper, boxStyle]}
        onPress={() => {
          !dropdown ? slidedown() : slideup();
        }}
      >
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <View style={{ flex: 0.15 }}></View>
          <View style={{ flex: 0.55, justifyContent: 'center' }}>
            <Text style={[styles.inputStyle, { alignSelf: 'baseline' }]}>
              {selectedval == ''
                ? placeholder
                  ? placeholder
                  : 'Select option'
                : selectedval}
            </Text>
          </View>
          <View style={{ flex: 0.3, justifyContent: 'center' }}>
            <Image
              source={require('../../assets/images/selectList/chevron.png')}
              resizeMode="contain"
              style={{
                width: 16 * CommonStyles.scalableFontRatio,
                height: 16 * CommonStyles.scalableFontRatio,
                alignSelf: 'center',
              }}
            />
          </View>
        </View>
      </TouchableOpacity>
      {dropdown ? (
        <Animated.View
          style={[
            { maxHeight: animatedvalue },
            styles.dropdown,
            dropdownStyles,
          ]}
        >
          <ScrollView
            contentContainerStyle={{
              paddingVertical: 6 * CommonStyles.scalableFontRatio,
              overflow: 'hidden',
            }}
            nestedScrollEnabled={true}
          >
            {filtereddata.length >= 1 &&
              filtereddata.map((item: L1Keys, index: number) => {
                let value = item.value ?? item;
                return (
                  <TouchableOpacity
                    style={[styles.option, dropdownItemStyles]}
                    key={index}
                    onPress={() => {
                      setSelected(value);
                      setSelectedVal(value);
                      slideup();
                      setTimeout(() => {
                        setFilteredData(data);
                      }, 800);
                    }}
                  >
                    <View
                      style={{ flex: 1, flexDirection: 'row', width: '100%' }}
                    >
                      <View style={{ flex: 0.15 }}></View>
                      <View style={{ flex: 0.55 }}>
                        <Text style={styles.dropdownTextStyles}>{value}</Text>
                      </View>
                      <View style={{ flex: 0.3 }}></View>
                    </View>
                  </TouchableOpacity>
                );
              })}
          </ScrollView>
        </Animated.View>
      ) : null}
    </View>
  );
};

export default SelectList;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.purpleLight,
    borderColor: Colors.purpleLight,
    flexDirection: 'row',
    borderRadius: 8 * CommonStyles.scalableFontRatio,
    height: 40 * CommonStyles.scalableFontRatio,
  },
  dropdown: {
    backgroundColor: Colors.purpleLight,
    borderRadius: 10,
    borderColor: Colors.purpleLight,
    marginTop: 10,
    overflow: 'hidden',
  },
  option: {
    paddingVertical: 6 * CommonStyles.scalableFontRatio,
    overflow: 'hidden',
  },
  dropdownTextStyles: {
    color: Colors.white,
    fontSize: 12.5 * CommonStyles.scalableFontRatio,
  },
  inputStyle: {
    textAlign: 'center',
    color: Colors.white,
    fontWeight: '500',
    fontSize: 13 * CommonStyles.scalableFontRatio,
  },
});
