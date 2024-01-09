import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
export const styles = StyleSheet.create({
  main_conatiner_Fork_1: { backgroundColor: Colors.white, flex: 1 },
  Description:{
    ...Typography.gilroy_semibold_32_384,
    color:Colors.primaryGround900,
    paddingVertical:"1%",
  },
  text_Container:{
    marginTop:Platform?.OS==="ios"?80:40,
    paddingHorizontal:37,
  },
  text_Container_1:{
    marginTop:Platform?.OS==="ios"?40:10,
    paddingHorizontal:37,
  },
  SmalldeviceHeader: {
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  main_conatiner: {
    marginTop: "9%",
    paddingLeft: 17,
    paddingRight:"15%",
    zIndex: 1,
  },
  LogoDefault: {
    marginTop: Platform.OS === "ios" ? "5%" : "5%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  Component_Container:{marginTop:50,paddingHorizontal:37},
  smallScreenconatiner:{
    marginTop: 60,
    paddingHorizontal: 17,
    zIndex: 1,
  },
  
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
