import { FC } from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
  icon: React.ReactNode;
}

const SmallSecondaryIconButton: FC<Props> = ({
  titleText,
  icon,
  onPress,
  disable,
}) => {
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
      <View style={styles.icon}>{icon}</View>
    </TouchableOpacity>
  );
};

export default SmallSecondaryIconButton;

const styles = StyleSheet.create({
  icon: {
    paddingLeft: 4,
  },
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
    flexDirection: "row",
  },
})