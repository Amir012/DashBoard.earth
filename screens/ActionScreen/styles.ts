import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Platform } from "react-native";

export const mdStyles = StyleSheet.create({
  heading1: {
    fontWeight: "bold",
  },
  heading2: {
    fontWeight: "bold",
  },
  heading3: {
    fontWeight: "bold",
    color: Colors.mainlyBlue,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
    color: Colors.primaryGround900,
    paddingHorizontal: 15,
    marginBottom: 0,
    width: "100%",
    alignSelf: "center",
  },
  link: {
    textDecorationLine: "underline",
    color: Colors.newGroundGreen,
  },
});

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  settingModal: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
    screen: {
    flex: 1,
  },
  backButton: {
    marginTop: 50,
    paddingHorizontal: 26,
  },
  text: {
    color: Colors.boldBlue,
  },
  Source_View:{
    flexDirection:'row',
    justifyContent:'center',
    paddingHorizontal:30
  },
  buttons: {
    borderColor: Colors.boldBlue,
    padding: 5,
    justifyContent: "center",
    marginLeft: 10,
    width: "50%",
    marginRight: 5,
    borderWidth: 1,
    flexDirection: "row",
    marginTop: 10,
    alignItems: "center",
    borderRadius: 20,
  },
  screenWrapper: {
    paddingTop: 25,
    paddingHorizontal: 26,
    paddingBottom: 10,
  },
  multiStepWrapper: {
    width: "100%",
    marginBottom: 10,
  },
  multiStepCountText: {
    marginBottom: 10,
  },
  titleWrapper: {
    paddingBottom: 10,
  },
  title: {
    textTransform: "none",
    textAlign: "center",
    color: Colors.mainlyGreen,
    marginTop: 4,
  },
  TreeTitle: {
    textTransform: "none",
    color: Colors.mainlyGreen,
    marginTop: 4,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  image: {
    width: "100%",
    alignSelf: "center",
    height: 180,
    marginBottom: 10,
    resizeMode: "cover",
    borderRadius: 15,
  },
  treeImage: {
    width: "100%",
    alignSelf: "center",
    height: 210,
    marginBottom: 10,
    backgroundColor: "red",
    resizeMode: "cover",
    borderRadius: 15,
  },
  webView: {
    height: 220,
    borderRadius: 15,
    marginBottom: 10,
  },
  source: {
    color: Colors.primaryGround900,
    ...Typography.gilorymedium_12_line14,
    textAlign: "center",
    flexDirection: "row",
  },
  link: {
    color: Colors.primaryGround900,
    textDecorationLine: "underline",
    marginLeft: 5,
  },
  button: {
    height:56,
    paddingHorizontal: 26,
    marginVertical: 26,
    marginBottom: 30,
    backgroundColor: Colors.primaryGround900,
  },
  buttonCalender: {
    marginTop: 10,
    width: "60%",
  },
  buttonLabel: {
    color: Colors.white,
    ...Typography.giloryBold_18_line18,
    textTransform:"capitalize",
  },
  removeLink: {
    paddingVertical: 5,
  },
  remove: {
    color: Colors.touchResponsiveItems,
    fontSize: 14,
    textAlign: "center",
  },
  commitMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  commitScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  commitBackButton: {
    marginHorizontal: 26,
    marginTop: 13,
  },
  anonymous_modal:{
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    bottom: 60,
    width: "100%",
    display: "flex",
    alignSelf: "center",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  anonymous_saved:{
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    top: 30,
    display: "flex",
    alignSelf: "center",
    width: "100%",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  commitTitle: {
    ...Typography.HeadingMedium,
    color: Colors.mainlyGreen,
    marginHorizontal: 26,
    textAlign: "center",
    marginTop: 13,
  },
  commitSubTitle: {
    ...Typography.HeadingSmall,
    marginHorizontal: 26,
    color: Colors.mainlyGreen,
    marginTop: 40,
  },
  commitDes: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 20,
  },
  commitRowView: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginHorizontal: 16,
    marginTop: 20,
    alignItems: "center",
  },
  commitAgreeText: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginLeft: 4,
  },
  commitInput: {
    marginTop: 40,
    color: Colors.black,
    marginHorizontal: 26,
  },
  commitButton: {
    position: "absolute",
    bottom: 52,
    width: "88%",
    backgroundColor: Colors.lightGreen,
    alignSelf: "center",
  },
  congratsMain: {
    flex: 1,
    backgroundColor: Colors.secondrySkyGround,
  },
  congratsScroll: {
    flexGrow: 1,
    backgroundColor: Colors.secondrySkyGround,
    marginTop: 20,
  },
  congratsTitle: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.primaryGround900,
    marginTop: 26,
  },
  congratsImg: {
    resizeMode: "cover",
    width: "100%",
    height: 350,
  },
  congratsDes: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 24,
    marginBottom: 70,
  },
  congratsButton: {
    alignSelf: "center",
    width: "88%",
    marginBottom: 26,
    marginTop: 13,
    backgroundColor: Colors.activeButtonColor,
  },
  multiTreeTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  multiTreeInput: {
    marginTop: 13,
    height: 55,
  },
  buttonSelection: {
    marginLeft: 13,
    justifyContent: "center",
    height: 45,
  },
  children: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
  },
  modal: {
    borderRadius: 8,
    backgroundColor: Colors.faloralWhite,
    height: 600,
  },
  multiTreeButton: {
    position: "absolute",
    width: "88%",
    backgroundColor: Colors.lightGreen,
    alignSelf: "center",
  },
  picksRowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 13,
  },
  picksImg: {
    width: 48,
    height: 48,
    borderRadius: 100,
    marginLeft: 10,
  },
  subTitle: {
    ...Typography.Bodyregular,
    marginLeft: 16,
    width: "70%",
    color: Colors.primaryGround900,
  },
  rightTreeContainer: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  rightTreeScroll: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  rightTreeTitle: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textAlign: "center",
    marginTop: 10,
  },
  rightTreeDes: {
    ...Typography.Bodybold,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textAlign: "left",
    marginTop: 20,
  },
  rightTreeImage: {
    width: "100%",
    height: 420,
    marginTop: 20,
  },
  rightTreeBtn: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
    marginTop: 44,
  },
  popupCrossIcon: {
    marginTop: Platform.OS === "android" ? 16 : 32,
    padding: 20,
    marginHorizontal: 26,
    alignSelf: "flex-end",
  },
  popupTitle: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  selectedPopupTitle: {
    ...Typography.hyperLinkSmall,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  popupInfoContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 26,
    paddingVertical: 13,
    backgroundColor: Colors.warmNeutralGround,
  },
  popupImg: {
    width: 84,
    height: 84,
    borderRadius: 100,
  },
  popupDataView: {
    width: "70%",
  },
  popupDataTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  popupDes: {
    ...Typography.hyperLink,
    color: Colors.primaryGround900,
    marginTop: 10,
  },
  popupBtn: {
    width: 169,
    backgroundColor: Colors.lightGreen,
    marginTop: 15,
    height: 29,
  },
  clearPopupBtn: {
    width: 200,
    backgroundColor: Colors.lightGreen,
    height: 29,
  },
  modalContainer: {
    marginHorizontal: 26,
    backgroundColor: Colors.warmNeutralGround,
    borderTopLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  modalTitle: {
    paddingLeft: 26,
    paddingRight: 6,
    paddingTop: 26,
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  modalBtn: {
    marginHorizontal: 13,
    backgroundColor: Colors.lightGreen,
    marginTop: 15,
    marginBottom: 30,
  },
});
