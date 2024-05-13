import { FC } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
  titleText?: string;
  onPress?: () => void;
  disable?: any;
}

const SecondaryButton: FC<Props> = ({ titleText, onPress, disable }) => {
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

export default SecondaryButton;

const styles = StyleSheet.create({
  text: {
    fontFamily: "gilroy-extrabold",
    color: "#1A3E14",
    fontSize: 17,
    lineHeight: 20.4,
    fontWeight: "800",
  },
  container: {
    width: "100%",
    height: 68,
    borderWidth: 2,
    borderColor: "#1A3E14",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
})