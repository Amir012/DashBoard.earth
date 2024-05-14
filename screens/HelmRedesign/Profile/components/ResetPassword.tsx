import { StyleSheet, View, Text } from "react-native";
import { Button } from "react-native-paper";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import GoArrow from "../images/GoArrow.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";

export function ResetPassword({ onPress }: { onPress: () => void }) {
  const languages = useRecoilValue(LanguageData);

  return (
    <View style={styles.container}>
      <View style={styles.actionContainer}>
        <Text style={styles.title}>
          {LanguageTranslation("RESET_PASSWORD", languages) ?? "Reset Password"}
        </Text>
        <View>
          <Text>
            {LanguageTranslation("RESET_YOUR_PASSWORD_TEXT", languages) ??
              "Enter the email associated with your account, and we will send an email with instructions to update your password."}
          </Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          onPress={onPress}
          accessibilityLabel={
            LanguageTranslation("RESET_PASSWORD", languages) ?? "Reset Password"
          }
        >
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
