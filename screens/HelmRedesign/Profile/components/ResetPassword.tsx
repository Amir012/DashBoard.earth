import { StyleSheet, View, Text } from "react-native";
import { Button } from "react-native-paper";

import Colors from "constants/Colors";

export function ResetPassword() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <View style={styles.languageContainer}>
        <Text>
          Enter the email associated with your account, and we will send an
          email with instructions to update your password.
        </Text>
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
  },
  title: {
    color: "#000",
    fontSize: 20,
    fontWeight: "900",
    fontFamily: "Gilroy-extrabold",
    lineHeight: 22,
  },
});
