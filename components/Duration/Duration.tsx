import Colors from 'constants/Colors';
import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle, Image, TextStyle } from 'react-native';
import { Duration } from 'modules/types';
import TitleText from '../TitleText';
import { images } from '../../assets/images';

interface Props {
  duration: Partial<Duration>;
  style?: StyleProp<ViewStyle>;
  icon?: any;
  textStyle?: StyleProp<TextStyle>
}

const DurationComponent: React.FC<Props> = ({ duration, style, icon, textStyle }) => {
  if (!duration) return null;
  const { seconds, minutes, hours } = duration;
  return (
    <View style={[styles.wrapper, style]}>
      <Image style={styles.icon} source={images.clockIcon} />
      {!!hours && <TitleText style={styles.text}>{hours}H </TitleText>}
      {!!minutes && <TitleText style={styles.text}>{minutes} MIN </TitleText>}
      {!!seconds && <TitleText style={styles.text}>{seconds} S</TitleText>}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 12,
    color: Colors.lightGround400,
  },
  icon: {
    width: 13,
    height: 13,
    marginRight: 6,
  },
});

export default DurationComponent;
