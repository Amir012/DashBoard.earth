import React from 'react';
import { Text, TouchableOpacity, View, Image } from 'react-native';
import { styles } from './styles';
import GoArrow from 'assets/svg/GoArrow.svg';

interface Props {
  onPress: any;
  containerStyle: any;
  source: any;
  title: string;
  description: string;
}

const CustomYouButton: React.FC<Props> = ({
  onPress,
  containerStyle,
  source,
  title,
  description,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.youButtonMain, containerStyle]}>
      <View style={styles.youButtonContainer}>
        <View style={styles.youButtonRow}>
          <Image source={source} style={styles.youButtonIcon} />
          <Text style={styles.youButtonTitle}>{title}</Text>
        </View>
        <Text style={styles.youButtonDes}>{description}</Text>
      </View>
      <TouchableOpacity onPress={onPress}>
        <GoArrow />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
export default CustomYouButton;
