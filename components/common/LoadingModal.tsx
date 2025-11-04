import React from 'react';
import { ActivityIndicator, Modal, View } from 'react-native';

import { Colors, CommonStyles } from '../../constants';

interface props {
  visible: boolean;
}

export default function LoadingModal({ visible = false }: props) {
  return (
    <Modal animationType="none" transparent={true} visible={visible}>
      <View style={CommonStyles.modalBackground}>
        <View style={CommonStyles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.tintColor} />
        </View>
      </View>
    </Modal>
  );
}
