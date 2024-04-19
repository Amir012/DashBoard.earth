import React from "react";
import { Text, StyleSheet, StyleProp, TextStyle } from "react-native";
import Colors from "constants/Colors";

interface Props {
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  onPress?: () => void;
  children: React.ReactNode;
}

const RegularText: React.FC<Props> = ({ children, style, ...props }) => {
  return (
    <Text {...props} style={[styles.text, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: "Lato_700Bold",
    fontSize: 15,
    color: Colors.white,
  },
});

export default RegularText;
