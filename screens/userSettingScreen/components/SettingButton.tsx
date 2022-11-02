import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import GoArrow from 'assets/svg/GoArrow.svg';

interface Props {
  title: string;
  description: string;
  onPress: any;
  containerStyle?: any;
}

const SettingButton: React.FC<Props> = ({ onPress, containerStyle, title, description }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.settingButton, containerStyle]}>
      <View style={styles.settingButtonSubView}>
        <Text style={styles.settingButtonTitle}>{title}</Text>
        <Text style={styles.settingButtonDes}>{description}</Text>
      </View>
      <TouchableOpacity onPress={onPress}>
        <GoArrow />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
export default SettingButton;
