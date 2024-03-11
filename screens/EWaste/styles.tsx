import Colors from "../../constants/Colors";
import Typography from "../../constants/Typography";
import { StyleSheet, Dimensions, Platform, PixelRatio } from "react-native";
export const styles = StyleSheet.create({
    Heading:{
      marginTop:23,
      alignSelf:'center',
      textAlign:'center',
      ...Typography.gilroy_semibold30_line36,
      color:Colors.primaryGround900,
    },
    OHMHeading:{
      marginTop:49,
      paddingHorizontal:20,
      alignSelf:'center',
      textAlign:'center',
      ...Typography.gilroy_semibold30_line36,
      color:Colors.primaryGround900,
    },
    description:{
      textAlign:'center',
      alignContent:'center',
      marginTop:18,
      paddingHorizontal:36,
      ...Typography.dropdownText_deading,
    },
    OHMdescription:{
      textAlign:'center',
      alignContent:'center',
      marginTop:22,
      paddingHorizontal:26,
      ...Typography.dropdownText_deading,
    },
    icon:{
      flex: 1,
      justifyContent: "center",
      alignSelf: "center",
      marginTop: 13,
    },
    boxForImage:{
      width:320,
      height:320,
      marginTop:'10%',
      backgroundColor:Colors.box_color,
      alignSelf:'center',
      borderRadius:15,
      borderColor:"#3C3C3C",
    },
    CameraImage:{
      width:190,
      height:149,
      marginTop:'15%',
      alignSelf:'center',
    },
    uploadPhoto:{
      marginTop:8,
      width:91,
      textAlign:'center',
      color:Colors.primaryGround900
    },
    Compost_button: {
      position:"absolute",
      bottom:'1%',
      alignSelf:'center',
      marginTop: 34,
      marginHorizontal: 22,
      backgroundColor: Colors.primaryGround900,
      height: 56,
      width:"85%",
      marginBottom: 30,
    },
    buttonTextCompost: {
      ...Typography.Actiontitles,
      color: Colors.white,
    },
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
