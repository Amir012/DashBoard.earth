import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  buttonStyle:any;
}

const PrimaryButton = ({ title, onPress,buttonStyle }: PrimaryButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={buttonStyle}
    >
      <Text
        style={{
          color: "#FFF",
          fontSize: 15,
          fontFamily: "gilroy-bold",
          lineHeight: 16,
          textTransform: "uppercase",
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export { PrimaryButton };
