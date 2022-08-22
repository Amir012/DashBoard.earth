import Colors from 'constants/Colors';
import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Duration } from 'modules/types';
import TitleText from '../TitleText';

interface Props {
  duration: Partial<Duration>;
  style?: StyleProp<ViewStyle>;
  textStyle?: any;
  icon?: any;
}

const DurationComponent: React.FC<Props> = ({ duration, style, textStyle, icon }) => {
  if (!duration) return null;
  const { seconds, minutes, hours } = duration;
  return (
    <View style={[styles.wrapper, style]}>
      <View style={styles.icon}>{icon}</View>
      {!!hours && <TitleText style={[styles.text, textStyle]}>{hours}H </TitleText>}
      {!!minutes && <TitleText style={[styles.text, textStyle]}>{minutes} MIN </TitleText>}
      {!!seconds && <TitleText style={[styles.text, textStyle]}>{seconds} S</TitleText>}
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
