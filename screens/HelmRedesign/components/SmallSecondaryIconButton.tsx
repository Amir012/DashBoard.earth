
import { FC } from "react";
import { TouchableOpacity, Text } from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
}

const SmallSecondaryIconButton: FC<Props> = ({ titleText, onPress, disable }) => {
  return (
    <TouchableOpacity
      style={{
        width: "100%",
        height: 68,
        backgroundColor: "#1A3E14",
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
      }}
      disabled={disable}
      onPress={onPress}
    >
      <Text
        style={{
          fontFamily: "gilroy-extrabold",
          color: "#FFFFFF",
          fontSize: 17,
          lineHeight: 20.4,
          fontWeight: "800"
        }}
      >
        {titleText}
      </Text>
    </TouchableOpacity>
  );
};

export default SmallSecondaryIconButton;
