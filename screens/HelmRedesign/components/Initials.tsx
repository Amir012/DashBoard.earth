import { StyleSheet, View } from "react-native";

import TitleText from "components/TitleText";
import Colors from "constants/Colors";

export function Initials({ name }: { name: string }) {
  const parts = name?.split(" ");

  const firstLetter = parts?.[0]?.charAt(0)?.toUpperCase();
  const secondLetter = parts?.[1]?.charAt(0)?.toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <TitleText style={styles.text}>
          {firstLetter || secondLetter ? `${firstLetter}${secondLetter}` : "DE"}
        </TitleText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.newGreenColor,
    borderRadius: 100,
    width: 90,
    height: 90,
  },
  text: {
    fontSize: 24,
    color: "#fff",
  },
});
