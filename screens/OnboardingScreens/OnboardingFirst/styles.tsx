import { Platform, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

const styles = StyleSheet.create({
    main_container: { flex: 1, backgroundColor: Colors.white },
    loginButton: {
      flexDirection: "row",
      alignSelf: "center",
      alignItems: "center",
      marginHorizontal: 26,
      marginBottom: 20,
      marginTop: "4%",
    },
    logostyle: {
      marginTop: "13%",
      height: 80,
      width: 80,
      justifyContent: "center",
      alignSelf: "center",
    },
    button_container: {
      flexDirection: "row",
      alignSelf: "center",
      alignItems: "center",
      marginHorizontal: 26,
      marginBottom: 20,
      marginTop: "3%",
      zIndex: 1,
    },
    text_Container: {
      marginTop: Platform?.OS === "ios" ? "13%" : "10%",
      paddingHorizontal: 39,
    },
    smallDeviceTextContainer: {
      marginTop: "8%",
      paddingLeft: 20,
    },
    Welcome_heading: {
      ...Typography.giloryBold_55_line60,
      letterSpacing: 0.25,
      color: Colors.primaryGround900,
    },
    Description: {
      ...Typography.gilroy_semibold_32_384,
      color: Colors.primaryGround900,
      paddingVertical: 32,
      paddingRight: 30,
    },
    Descriptionforsmalldevice: {
      ...Typography.gilroy_semibold_32_384,
      color: Colors.primaryGround900,
      paddingVertical: 32,
    },
    get_started: {
      backgroundColor: Colors.compost_green,
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      width: "83%",
      height: 60,
      paddingVertical: 15,
      borderRadius: 40,
      marginTop: 10,
    },
    smallScreenget_started:{
      backgroundColor: Colors.compost_green,
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      width: "96%",
      height: 60,
      paddingVertical: 15,
      borderRadius: 40,
      marginTop: 10,
    },
    notLAContainer: {
      position: "absolute",
      flex: 1,
      bottom: 22,
      zIndex: 1,
      alignSelf: "center",
    },
    notLaText: {
      color: Colors.white,
      opacity: 0.9,
      textDecorationLine: "underline",
      ...Typography.gilroyBold_16_line21,
      letterSpacing: 0.48,
    },
    notLAText_2:{
        color: Colors.primaryGround900,
        opacity: 0.9,
        textDecorationLine: "underline",
        ...Typography.gilroyBold_16_line21,
        letterSpacing: 0.48,
    },
    notLaFlow: {
      textAlign: "center",
    },
  });

export default styles;
