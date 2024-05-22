import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Text, View } from "react-native";

export function PrizeCardDescription({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <View style={{ flexDirection: "column" }}>
      <Text style={styles.heading} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.description} numberOfLines={3}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: Colors.black,
    opacity: 0.4,
    paddingBottom: 8,
    ...Typography.gilorysemi_12_line14,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  description: {
    color: Colors.black,
    paddingBottom: 16,
    alignSelf: "stretch",
    width: "100%",
    ...Typography.giloryExtraBold_16_line19,
  },
});
