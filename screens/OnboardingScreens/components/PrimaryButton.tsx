import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import NextIcon from "../../../assets/svg/NextIcon.svg";
import Colors from "constants/Colors";

interface PrimaryButtonProps {
  title?: string;
  onPress?: () => void;
  buttonStyle?: any;
  svg?: any;
}

const PrimaryButton = ({
  title,
  onPress,
  buttonStyle,
  svg,
}: PrimaryButtonProps) => {
  if (svg) {
    return (
      <View style={styles.svgContainer}>
        <TouchableOpacity style={styles.svgButton} onPress={onPress}>
          <NextIcon />
        </TouchableOpacity>
      </View>
    );
  } else {
    return (
      <TouchableOpacity onPress={onPress} style={[styles.button, buttonStyle]}>
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  }
};

const styles = StyleSheet.create({
  svgContainer: {
    position: "absolute",
    bottom: "2.5%",
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
    end: "6%",
    zIndex: 1,
  },
  svgButton: {
    flex: 1,
    height: 64,
    width: 64,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    // Your existing button styles go here
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontFamily: "gilroy-bold",
    lineHeight: 20,
    textTransform: "uppercase",
  },
});

export { PrimaryButton };
