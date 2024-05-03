import moment from "moment";
import { StyleSheet, Text, View } from "react-native";

import Colors from "constants/Colors";

export function DateHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{moment().format("MMM D, YYYY")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  text: {
    color: Colors.black,
    fontFamily: "gilroy-extrabold",
    lineHeight: 18,
    fontSize: 16,
    fontWeight: "800",
  },
});
