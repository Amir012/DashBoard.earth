import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface LinkButtonProps {
  text: string;
  onPress: () => void;
}

const LinkPrimaryButton = ({ text, onPress }: LinkButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text
        style={{
          fontFamily: "gilroy-bold",
          textDecorationLine: "underline",
          fontWeight: '700',
          fontSize: 16,
          color: "#253837"
        }}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export { LinkPrimaryButton };
