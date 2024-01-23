import React, { FC } from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import NextIcon from "../assets/svg/NextIcon.svg";
import Colors from "constants/Colors";

interface Props {
  onPress: () => void;
}

const NextButton: FC<Props> = ({ onPress }) => {
  return (
    <View
      style={styles.container}
    >
      <TouchableOpacity style={styles.icon} onPress={onPress}>
        <NextIcon />
      </TouchableOpacity>
    </View>
  );
};

export default NextButton;

const styles = StyleSheet.create({
  icon: {
    height: 64,
    width: 64,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
  },
})