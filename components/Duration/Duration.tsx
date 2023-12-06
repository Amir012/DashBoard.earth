import Colors from 'constants/Colors';
import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, Image, TextStyle, ImageStyle } from 'react-native';
import { Duration } from 'modules/types';
import TitleText from '../TitleText';
import { images } from '../../assets/images';
import Clock from "react-native-vector-icons/Fontisto";
interface Props {
  duration: Partial<Duration>;
  style?: StyleProp<ViewStyle>;
  icon?: any;
  iconStyle?: StyleProp<ImageStyle>;
  textStyle?: StyleProp<TextStyle>
}

const DurationComponent: React.FC<Props> = ({ iconStyle, duration, style, textStyle, icon }) => {
  if (!duration) return null;
  const { seconds, minutes, hours } = duration;
  return (
    <View style={[styles.wrapper, style]}>
      {icon ? <Clock name="clock" style={{marginHorizontal:4}} size={13} color={Colors.white} />:
       <Image style={[styles.icon,iconStyle]} source={images.clockIcon} />}
      {!!hours && <TitleText style={[styles.text,textStyle]}>{hours}H </TitleText>}
      {!!minutes && <TitleText style={[styles.text,textStyle]}>{minutes} MIN </TitleText>}
      {!!seconds && <TitleText style={[styles.text,textStyle]}>{seconds} S</TitleText>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
  },
  text: {
    fontSize: 12,
  },
  icon: {
    tintColor:Colors.lightGround400,
    width: 13,
    height: 13,
    marginHorizontal:3,
  },
});

export default DurationComponent;
