import { FC } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
}

const SmallSecondaryButton: FC<Props> = ({ titleText, onPress, disable }) => {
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

export default SmallSecondaryButton;

const styles = StyleSheet.create({
  text: {
    fontFamily: "gilroy-extrabold",
    color: "#1A3E14",
    fontSize: 17,
    lineHeight: 20.4,
    fontWeight: "800",
  },
  container: {
    borderRadius: 79,
    borderWidth: 2,
    borderColor: "#1A3E14",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
})