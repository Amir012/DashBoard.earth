import { StyleSheet, Text, View } from "react-native";

import Colors from "constants/Colors";

export function Chip({
  text,
  icon,
  accessibilityLabel,
  containerStyle,
}: {
  text: string | number;
  icon: React.ReactNode;
  accessibilityLabel?: string;
  containerStyle?: object;
}) {
  return (
    <View
      style={[styles.container, containerStyle]}
      accessibilityLabel={accessibilityLabel}
    >
      <Text style={styles.text}>{text}</Text>
      <View style={styles.icon}>{icon}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.cream,
    borderRadius: 20,
    marginLeft: 6,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  text: {
    fontFamily: "gilroy-extrabold",
    fontSize: 15,
    fontWeight: "900",
    marginRight: 3,
    marginLeft: 6,
    lineHeight: 20,
  },
  icon: {
    marginRight: 4,
    display: "flex",
    justifyContent: "center",
  },
});
