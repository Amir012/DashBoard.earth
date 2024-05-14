import { StyleSheet, View, Text } from "react-native";
import { Button } from "react-native-paper";

import Colors from "constants/Colors";
import GoArrow from "../images/GoArrow.svg";

export function ResetPassword({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.container}>
      <View style={styles.actionContainer}>
        <Text style={styles.title}>Reset Password</Text>
        <View>
          <Text>
            Enter the email associated with your account, and we will send an
            email with instructions to update your password.
          </Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button onPress={onPress}>
          <GoArrow />
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 31,
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 1,
    paddingBottom: 31,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    color: "#000",
    fontSize: 20,
    fontWeight: "900",
    fontFamily: "Gilroy-extrabold",
    marginBottom: 10,
  },
  actionContainer: {
    flexBasis: "80%",
  },
  buttonContainer: {
    flexBasis: 60,
  },
});
