import { StyleSheet, View, Text } from "react-native";
import { Button } from "react-native-paper";

import Colors from "constants/Colors";

export function NotificationPreferences() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notification Preferences</Text>
      <View style={styles.languageContainer}>
        <View style={styles.language}>
          <Button>Update</Button>
        </View>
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
