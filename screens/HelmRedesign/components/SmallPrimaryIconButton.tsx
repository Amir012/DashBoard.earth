import { FC } from "react";
import { TouchableOpacity, Text, View, StyleSheet} from "react-native";

interface Props {
  titleText: string;
  onPress: () => void;
  disable?: any;
  icon: React.ReactNode;
}

const SmallPrimaryIconButton: FC<Props> = ({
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

export default SmallPrimaryIconButton;

const styles = StyleSheet.create({
  icon: {
    paddingLeft: 4,
  },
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
    paddingHorizontal: 12,
    paddingVertical: 16,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
  },
})