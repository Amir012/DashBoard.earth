import { StyleSheet, View, Text, Linking } from "react-native";
import { Button } from "react-native-paper";

import Colors from "constants/Colors";

export function NotificationPreferences() {
  const handleGoToSetting = () => {
    Linking.openSettings();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notification Preferences</Text>
      <View style={styles.buttonContainer}>
        <Button onPress={handleGoToSetting} labelStyle={styles.buttonLabel}>
          Update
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
  },
  title: {
    color: "#000",
    fontSize: 20,
    fontWeight: "900",
    fontFamily: "Gilroy-extrabold",
    lineHeight: 22,
  },
  buttonContainer: {
    backgroundColor: Colors.newGreenColor,
    width: 200,
    marginTop: 10,
    borderRadius: 15,
    display: "flex",
  },
  buttonLabel: {
    color: "#FFF",
    fontFamily: "Gilroy-extrabold",
    textTransform: "uppercase",
    paddingLeft: 5,
    fontWeight: "800",
  },
});
