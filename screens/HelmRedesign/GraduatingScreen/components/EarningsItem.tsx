import { StyleSheet, Text, View } from "react-native";

import StarPoint from "assets/svg/StarPoint.svg";
import { Chip } from "components/Chip";
import Colors from "constants/Colors";

export function EarningsItem({
  stars,
  name,
  timesDone,
}: {
  stars: number;
  name: string;
  timesDone: number;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.timesDone}>{timesDone}x</Text>
        <Text style={styles.name} lineBreakStrategyIOS="hangul-word">
          {name}
        </Text>
      </View>
      <View style={styles.chipContainer}>
        <Chip
          text={stars}
          icon={<StarPoint />}
          accessibilityLabel={`${stars} stars earned`}
          containerStyle={styles.chip}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    justifyContent: "space-between",
  },
  textContainer: {
    display: "flex",
    flexDirection: "row",
  },
  chipContainer: {
    display: "flex",
    flexBasis: 52,
  },
  timesDone: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "gilroy-extrabold",
    marginRight: 10,
    flexBasis: 30,
    textAlign: "right",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily: "gilroy-extrabold",
    color: Colors.mediumGray,
  },
  chip: { backgroundColor: "#FFF" },
});
