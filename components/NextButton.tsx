import React, { FC } from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";
import NextIcon from "../assets/svg/NextIcon.svg";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  onPress: () => void;
  loading?: any;
}

const NextButton: FC<Props> = ({ onPress, loading }) => {
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator
          style={styles.icon}
          color={Colors.white}
          size="small"
        />
      ) : (
        <TouchableOpacity style={styles.icon} onPress={onPress}>
          <NextIcon />
        </TouchableOpacity>
      )}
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
});
