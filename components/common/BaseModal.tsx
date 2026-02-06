import React from 'react';
import type { JSX } from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { CommonStyles, Colors } from '../../constants';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesome } from '@expo/vector-icons';

type FlexAlignType =
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'stretch'
  | 'baseline';

interface props {
  isModalVisible: boolean;
  closeModal: () => void;
  onRequestClose?: () => void;
  children: JSX.Element | JSX.Element[];
  title: string;
  alignment?: 'auto' | FlexAlignType | undefined;
  position?: number;
  titleMargin?: number;
  editableModal?: boolean;
  closeIcon?: boolean;
}

export default function BaseModal({
  isModalVisible,
  closeModal,
  onRequestClose,
  children,
  title,
  alignment = 'center',
  position,
  titleMargin,
  editableModal,
  closeIcon = false,
}: props) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isModalVisible}
      onRequestClose={onRequestClose}
    >
      {editableModal ? (
        <View style={{ height: '100%', backgroundColor: Colors.white }}>
          <ScrollView>
            <View
              style={[
                CommonStyles.modalBackground,
                {
                  backgroundColor: Colors.white,
                  marginTop: position ? position : undefined,
                },
              ]}
            >
              <View
                style={[
                  CommonStyles.modalContainer,
                  { backgroundColor: Colors.purpleLighter },
                ]}
              >
                {closeIcon && (
                  <TouchableOpacity onPress={closeModal}>
                    <FontAwesome
                      name="close"
                      color={Colors.white}
                      size={28 * CommonStyles.scalableFontRatio}
                    />
                  </TouchableOpacity>
                )}
                <Text
                  maxFontSizeMultiplier={1.1}
                  minimumFontScale={1}
                  style={{
                    ...CommonStyles.modalTitle,
                    color: Colors.white,
                    marginVertical: 0.035 * CommonStyles.screenHeight,
                    alignSelf: alignment,
                    marginTop: titleMargin ? titleMargin : undefined,
                  }}
                >
                  {title}
                </Text>
                {children}
              </View>
            </View>
          </ScrollView>
        </View>
      ) : (
        <View
          style={[
            CommonStyles.modalBackground,
            {
              backgroundColor: Colors.white,
              marginTop: position ? position : undefined,
            },
          ]}
        >
          <View
            style={[
              CommonStyles.modalContainer,
              { backgroundColor: Colors.purpleLighter },
            ]}
          >
            {closeIcon && (
              <TouchableOpacity onPress={closeModal}>
                <FontAwesome
                  name="close"
                  color={Colors.white}
                  size={28 * CommonStyles.scalableFontRatio}
                />
              </TouchableOpacity>
            )}
            <Text
              maxFontSizeMultiplier={1}
              minimumFontScale={1}
              style={{
                ...CommonStyles.modalTitle,
                color: Colors.white,
                marginVertical: 0.035 * CommonStyles.screenHeight,
                alignSelf: alignment,
                marginTop: titleMargin ? titleMargin : undefined,
              }}
            >
              {title}
            </Text>
            {children}
          </View>
        </View>
      )}
    </Modal>
  );
}
