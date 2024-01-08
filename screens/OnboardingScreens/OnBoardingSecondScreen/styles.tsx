import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
export const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Header_style:{
    paddingTop: Platform.OS === "ios" ? "15%" : "15%",
    width: "100%",
    paddingHorizontal: 18,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  SmalldeviceHeader:{
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  animation:{
    width: "97%",
    alignSelf:'center',
    flex:1,
    zIndex:-1,
    marginTop:-100,
  },
  smallscreenanimation:{
    width: "100%",
    alignSelf:'center',
    flex:1,
    zIndex:-1,
    marginTop:-120,
  }
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
