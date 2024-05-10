import { Theme, useTheme } from "@react-navigation/native";
import { ActivityIndicator } from "react-native-paper";
import { StyleSheet } from "react-native";

import Colors from "constants/Colors";

export function WebViewLoader() {
  const theme = useTheme();

  return (
    <ActivityIndicator
      style={styles({ theme }).loader}
      color={Colors.learnBlack}
    />
  );
}

const styles = ({ theme }: { theme: Theme }) =>
  StyleSheet.create({
    loader: {
      flex: 1,
      height: "100%",
      width: "100%",
      alignSelf: "center",
      position: "absolute",
      zIndex: 1,
      backgroundColor: theme.colors.background,
      opacity: 0.5,
    },
  });
