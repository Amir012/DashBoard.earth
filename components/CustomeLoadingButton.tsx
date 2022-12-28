import React from 'react';
import { StyleSheet, TouchableOpacityProps, View } from 'react-native';
import Colors from 'constants/Colors';
import { ActivityIndicator } from 'react-native-paper';

interface Props extends TouchableOpacityProps {
  containerStyle: any;
  indicatorColor: any;
}

const CustomeLoadingButton: React.FC<Props> = ({ containerStyle, indicatorColor }) => (
  <View style={[styles.container, containerStyle]}>
    <ActivityIndicator
      size="small"
      color={indicatorColor}
      style={{ alignSelf: 'center' }}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    height: 44,
    paddingHorizontal: 20,
    borderRadius: 44,
    backgroundColor: Colors.lightGreen,
    shadowColor: Colors.lightGreen,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default CustomeLoadingButton;
