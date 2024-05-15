import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
export const styles = StyleSheet.create({
  welcome_compost_header: {
    width: "100%",
    paddingHorizontal: 16,
    paddingBottom: "3%",
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  progressBar: {
    height: 8,
    borderRadius: 50,
    width:"100%",
  },
  progressBar_radius:{
    borderRadius:24,
  },
  HeadingText:{
    alignSelf:'center',
    paddingLeft:'7%',
    color:Colors.black,
    ...Typography.giloryExtraBold_16_line16,
    letterSpacing:-0.16,
  },
  back_button_touch: {
    height: 30,
    width: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  Image_Container:{
    justifyContent: "center",
    paddingLeft: "5%",
    flex: 1,
    backgroundColor: "transparent",
  },
  fork_body_3: {
    width: "100%",
    ...Typography.gilroysemi_28_line33,
    color: Colors.black,
    letterSpacing:-1,
  },
  fork3_text1: {
    width: "85%",
    ...Typography.gilroy_semibold_20_24,
    color: Colors.black,
  },
  textDisplay_1: {
    marginTop: 5,
    ...Typography.gilorybold_14_line20,
    color: Colors.black,
  },
  textDisplay_2: {
    paddingVertical: 5,
    ...Typography.gilroy_semibold_displayText,
    color: Colors.black,
  },
  main_text_fork2: {
    marginBottom: 10,
    paddingRight: 15,
  },
  margin: {
    marginTop: 20,
  },
  main_view: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  IconMargin: { marginRight: 10 },
  Button_conatiner: { height: 80, backgroundColor: "transparent" },
  bottomLine: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E8E4D9",
  },
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
