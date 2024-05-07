import { StyleSheet, Text, View } from "react-native";

import StarPoint from "assets/svg/StarPoint.svg";
import { Chip } from "components/Chip";

export function Earnings({ stars }: { stars: number }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>You did it by earning</Text>
      <Chip
        text={stars}
        icon={<StarPoint />}
        accessibilityLabel={`${stars} stars earned`}
        containerStyle={styles.chip}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 17,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "gilroy-extrabold",
  },
  chip: {
    backgroundColor: "#FFF",
  },
});
