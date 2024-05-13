import { View, Text, StyleSheet } from "react-native";
import Checkmark from "../../../../assets/svg/Checkmark.svg";

interface Props {
  text: string;
}

const CheckItem = ({ text }: Props) => {
  return (
    <View style={styles.container}>
      <View>
        <Checkmark />
      </View>
      <View style={styles.description}>
        <Text
          style={styles.descriptionText}
        >
          {text}
        </Text>
      </View>
    </View>
  );
};

export default CheckItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  descriptionText: {
    fontFamily: "gilroy-extrabold",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 26.4,
  },
  description: {
    paddingLeft: 12,
  },
})