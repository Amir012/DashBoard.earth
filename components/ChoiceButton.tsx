import Colors from "constants/Colors";
import React from "react";
import { TouchableOpacity, Text } from "react-native";

interface Props {
  onPress: () => void;
  titleText: string;
}

const ChoiceButton = ({ onPress, titleText }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        height: 56,
        width: '100%',
        backgroundColor: "#2538371A",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 100,
      }}
    >
      <Text
        style={{
          color: Colors.primaryGround900,
          fontSize: 18,
          fontFamily: "gilroy-bold",
          lineHeight: 18,
        }}
      >
        {titleText}
      </Text>
    </TouchableOpacity>
  );
};

export default ChoiceButton;
