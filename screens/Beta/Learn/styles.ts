import Colors from "constants/Colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  refreshStyle:{
    flexDirection: "row",
    backgroundColor: Colors.learnBlack,
    height: 40,
    alignItems: "center",
    width: "100%",
  },
  padding: {
    paddingHorizontal: 15 
  },
  containerScreen: {
    backgroundColor: Colors.white,
    flex: 1,
  },
  container: {
    flex: 1,
  }
});
