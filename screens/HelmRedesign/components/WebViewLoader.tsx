import { useTheme } from "@react-navigation/native";
import { ActivityIndicator } from "react-native-paper";

import Colors from "constants/Colors";

export function WebViewLoader() {
  const theme = useTheme();

  return (
    <ActivityIndicator
      style={{
        flex: 1,
        height: "100%",
        width: "100%",
        alignSelf: "center",
        position: "absolute",
        zIndex: 1,
        backgroundColor: theme.colors.background,
        opacity: 0.5,
      }}
      color={Colors.learnBlack}
    />
  );
}
