import { FC } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
}

const SmallPrimaryButton: FC<Props> = ({ titleText, onPress, disable }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      disabled={disable}
      onPress={onPress}
    >
      <Text
        style={styles.text}
      >
        {titleText}
      </Text>
    </TouchableOpacity>
  );
};

export default SmallPrimaryButton;

const styles = StyleSheet.create({
  text: {
    fontFamily: "gilroy-extrabold",
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 20.4,
    fontWeight: "800",
  },
  container: {
    backgroundColor: "#1A3E14",
    borderRadius: 79,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
})