import Colors from "constants/Colors";
import { FC } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { opacity } from "react-native-reanimated/lib/typescript/reanimated2/Colors";

interface Props {
  titleText?: string;
  onPress?: () => void;
  disable?: any;
  loading?: boolean;
}

const PrimaryButton: FC<Props> = ({ titleText, onPress, disable, loading }) => {
  return (
    <TouchableOpacity
      style={[styles.container, { opacity: disable ? 0.5 : 1 }]}
      disabled={disable}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color={Colors.white} />
      ) : (
        <Text style={styles.text}>{titleText}</Text>
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  text: {
    fontFamily: "gilroy-extrabold",
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 20.4,
    fontWeight: "800",
  },
  container: {
    width: "100%",
    height: 68,
    backgroundColor: "#1A3E14",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
});
