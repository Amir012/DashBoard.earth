import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface Props {
    titleText: string;
    onPress: () => void;
}

const LargePrimaryButton = ({ titleText, onPress }: Props) => {
    return <TouchableOpacity style={styles.container} onPress={onPress}>
        <Text style={styles.title}>
            {titleText}
        </Text>
    </TouchableOpacity>;
}

export default LargePrimaryButton;

const styles = StyleSheet.create({
  title: {
    fontFamily: "gilroy-bold",
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
    color: "#FFFFFF",
  },
  container: {
    backgroundColor: "#253837",
    justifyContent: "center",
    alignItems: "center",
    width: '100%',
    paddingVertical: 13,
    borderRadius: 100,
  },
})