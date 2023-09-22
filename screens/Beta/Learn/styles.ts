import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Dimensions, Platform, StyleSheet } from "react-native";
let deviceWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  main_container_fork3: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  mainScrollView:{ marginTop: "7%", flexGrow: 1, backgroundColor: "white" },
});
