import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
}

const PrimaryButton = ({ title, onPress }: PrimaryButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#158377",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        paddingVertical: 15,
        borderRadius: 40,
      }}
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
