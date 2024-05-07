import Colors from "constants/Colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  refreshStyle:{
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#029485",
    height: 40,
    alignItems: "center",
    width: "100%",
  },
  wrapper: {
    width: "100%",
    height: 50,
    backgroundColor:Colors.white
  },
  buttonsWrapperRight: {
    justifyContent: "flex-end",
  },
  buttonsWrapper: {
    height: 50,
    flexDirection: "row",
    justifyContent:'space-between',
  },
  button: {
    marginLeft:"4%",
    width: 44,
    height: 44,
    marginTop: 5,
    alignItems: "center",
    justifyContent: "center",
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
    backgroundColor:Colors.white
  }
});
