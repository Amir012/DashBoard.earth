import { Text, View, StyleSheet } from "react-native";

import Colors from "constants/Colors";
import { AvatarLevel } from "./components/AvatarLevel";
import { AvatarPortrait } from "./components/AvatarPortrait";

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.upperSection}>
        <View style={styles.prizeContainer}>
          <Text>THIS IS THE PRIZE COMP</Text>
        </View>
        <Text style={styles.header}>Hello there.</Text>
      </View>
      <View style={styles.lowerSection}>
        <AvatarPortrait />
        <AvatarLevel name={"Cabby"} streak={7} stars={35} progress={0.3} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  header: {
    fontSize: 67,
    color: Colors.newGreenColor,
    fontFamily: "Gilroy-Heavy",
    lineHeight: 71,
    fontWeight: "900",
    paddingVertical: 12,
  },
  prizeContainer: {
    height: 130,
    backgroundColor: "#FFF",
  },
  upperSection: {},
  lowerSection: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    flex: 1,
    justifyContent: "space-between",
  },
});
