import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform } from "react-native";
export const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.compostModal,
    position: "absolute",
    top: "35%",
    width: "87%",
    alignSelf: "center",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: {
    color:Colors.black,
    ...Typography.LatoBold_18_line22,
    textAlign: "center",
    paddingHorizontal: 15,
    paddingTop: 15,
    marginHorizontal: 20,
  },
  Modal_title: {
    ...Typography.LatoBold_18_line22,
    textAlign: "center",
    paddingTop: 15,
    paddingHorizontal:20,
    color:Colors.black,
  },
  buttonTitle: {
    ...Typography.LatoReg_14_line18,
    textAlign: "center",
    alignSelf:'center',
    width:"75%",
    paddingVertical: 16,
    color:Colors.black,
  },
  Modal_buttonTitle:{
    ...Typography.LatoReg_14_line18,
    textAlign: "center",
    alignSelf:'center',
    width:"80%",
    paddingVertical: 14,
    color:Colors.black,
  },
  sub_container:{
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
    height: 50,
    borderTopWidth: 1.07,
    borderTopColor: Colors.lightGround400,
  },
  cancelButton: {
    flex: 1,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  loginbutton: {
    ...Typography.LatoReg_18_line22,
    color: Colors.CompostModalButton,
  },
  logoutbutton: {
    ...Typography.LatoBold_18_line22,
    color: Colors.CompostModalButton,
  },
  login_link_AnonymousUser_modal: {
    height: 50,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderStartWidth: 1.07,
    borderStartColor: Colors.lightGround400,
  },
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
