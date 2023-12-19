import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface LinkButtonProps {
  text: string;
  onPress: () => void;
}

const LinkButton = ({ text, onPress }: LinkButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text
        style={{
          fontFamily: "gilroy-bold",
          textDecorationLine: "underline",
          fontWeight: '700',
          fontSize: 16,
          color: "#FFFDF5"
        }}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export { LinkButton };
