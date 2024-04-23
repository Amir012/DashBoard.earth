import { ActivityIndicator, StyleSheet, View } from "react-native";
import Colors from "constants/Colors";

const ActivityLoader = () => {
    return <View
    style={[
      StyleSheet.absoluteFill,
      {
        backgroundColor: "rgba(191, 191, 191, 0.4)",
        justifyContent: "center",
        alignItems: "center",
      },
    ]}
  >
    <ActivityIndicator
      color={Colors.primaryGround900}
      size="small"
      style={{ flex: 1 }}
    />
  </View>;
}

export default ActivityLoader;