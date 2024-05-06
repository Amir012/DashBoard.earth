import React, { FC } from "react";
import { TouchableOpacity, Text, View } from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
  icon: React.ReactNode;
}

const PrimaryIconButton: FC<Props> = ({
  titleText,
  icon,
  onPress,
  disable,
}) => {
  return (
    <TouchableOpacity
      style={{
        width: "100%",
        height: 68,
        backgroundColor: "#1A3E14",
        borderRadius: 14,
        justifyContent: "flex-start",
        alignItems: "center",
        flexDirection: "row",
      }}
      disabled={disable}
      onPress={onPress}
    >
      <View style={{ paddingHorizontal: 20 }}>
        {icon}
      </View>
      <View style={{ justifyContent: 'center' }}>
        <Text
          style={{
            fontFamily: "gilroy-extrabold",
            color: "#FFFFFF",
            fontSize: 17,
            lineHeight: 20.4,
            fontWeight: "800",
          }}
        >
          {titleText}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default PrimaryIconButton;
