import { TouchableOpacity, Text, StyleSheet } from "react-native";
import Typography from "constants/Typography";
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
    ...Typography.giloryBold_23_29,
    color: "#FFFFFF",
  },
  container: {
    backgroundColor: "#253837",
    justifyContent: "center",
    alignItems: "center",
    alignSelf:'center',
    width: '97%',
    paddingVertical: 13,
    borderRadius: 100,
  },
})