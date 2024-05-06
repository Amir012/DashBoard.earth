import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
export const styles = StyleSheet.create({
  welcome_compost_header: {
    width: "100%",
    paddingHorizontal: 18,
    paddingBottom: "3%",
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  back_button_touch: {
    height: 30,
    width: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  Image_Container:{
    justifyContent: "center",
    paddingLeft: "7%",
    flex: 1,
    backgroundColor: "transparent",
  },
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
