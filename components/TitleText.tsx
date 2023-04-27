import React from 'react';
import { Animated, Text, StyleSheet, StyleProp, TextStyle, TextProps } from 'react-native';
import Colors from 'constants/Colors';
interface Props extends TextProps {
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  animated?: boolean;
   
}
const TitleText: React.FC<Props> = ({ children, style, animated,numberOfLines, ...props}) => {
  return animated ? (
    <Animated.Text  {...props} style={[styles.text, style]}>
      {children}
    </Animated.Text>
  ) : (
    <Text numberOfLines={numberOfLines} {...props} style={[styles.text, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: 'gilroy-bold',
    fontSize: 25,
    color: Colors.white,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
export default TitleText;
