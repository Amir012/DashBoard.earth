import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Platform } from "react-native";
export const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Description:{
    ...Typography.gilroy_semibold_32_384,
    color:Colors.primaryGround900,
    paddingVertical:"1%",
    paddingRight:"10%",
  },
  container:{
    marginTop:50,
    paddingHorizontal:37,
    zIndex:1,
  },
  LogoDefault: {
    marginTop: Platform.OS === "ios" ? "5%" : "5%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  scrollview:{flexGrow:1,marginBottom:30,zIndex:1},
  
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
