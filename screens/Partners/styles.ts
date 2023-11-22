import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  //localPartner
  conntainer: {
    backgroundColor: "#FFF",
    flex: 1,
  },
  flatlistoutercontainer: {
    paddingHorizontal: 25,
  },
  flatInercontainer: {
    backgroundColor: Colors.partner_tab_color_white,
    width:'96%',
    marginVertical: 10,
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderColor:'#3C3C3C',
    borderWidth:0.25,
  },
  descriptionText: {
    marginLeft: 16,
    width: "73%",
  },
  flatitemTitle: {
    ...Typography.HeadingSmall,
    paddingBottom: 5,
    color: Colors.primaryGround900,
  },
  flat_detail_text: {
    ...Typography.Invite_text,
    color: Colors.primaryGround900,
  },
  headercontainer: {
    // marginBottom: 20,
  },
  header_title: {
    ...Typography.gilroysemi_28_line33,
    textAlign:'center',
    color: Colors.primaryGround900,
  },
  header_detail: {
    ...Typography.gilorysemi_15_line133,
    textAlign:"center",
    color: Colors.primaryGround900,
    marginBottom: 25,
  },
  //IndividualPartner
  backButton: {
    marginHorizontal:5,
    height:44,
    width:44,
    justifyContent:'center',alignItems:'center'
  },
  morePathMainContainer: {
    borderRadius: 13,
    alignSelf:'center',
    borderLeftWidth:0.5,
    width: '88%',
    borderRightWidth:0.5,
    borderColor: Colors.accentCoral,
    backgroundColor: Colors.accentCoral,
    marginHorizontal: 26,
    marginTop: 24,
  },
  morePathSubContainer: {
    backgroundColor: Colors.warmNeutralGround,
    borderRadius: 13,
    width: "99%",
    alignSelf: "center",
    marginTop: 1,
  },
  morePathImage: {
    width: "101%",
    height: 140,
    alignSelf:'center',
    marginTop: -1,
  },
  indicatorView: {
    marginLeft: 26,
    marginTop: -40,
    justifyContent: "center",
  },
  animatedImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  titleView: {
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: "center",
    backgroundColor: Colors.white,
    alignItems: "center",
  },
  nameTitle: {
    fontSize: 15,
    color: Colors.black,
  },
  morePathTitle: {
    marginHorizontal: 26,
    marginTop: 15,
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  morePathDescription: {
    ...Typography.BodyregularFontWeight,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    marginTop: 10,
    marginBottom: 24,
  },
  morePathBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginVertical: 16,
    height: 29,
    width: "60%",
    alignSelf: "center",
  },
  morePathNewView: {
    backgroundColor: Colors.lightYellow,
    alignSelf: "flex-start",
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    position: "absolute",
    top: 0,
    left: 0,
  },
  morePathNewtext: {
    ...Typography.ButtonCopy,
    color: Colors.accentGray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    textTransform: "uppercase",
  },
  BackgroundImage: {
    height: 220,
    marginTop: -30,
    width: "100%",
  },
  headerTitle: {
    paddingHorizontal: 26,
    ...Typography.HeadinglargeIndividual,
    color: Colors.warmNeutralGround,
    width: "90%",
    marginTop: 30,
  },
  avtarImage: {
    marginHorizontal: 30,
    position: "absolute",
    marginTop: 150,
  },
  individualDescription: {
    marginTop: 40,
    marginHorizontal: 26,
    marginBottom: 5,
  },
  individualTextTitle: {
    color: Colors.primaryGround900,
    ...Typography.Individualdescription,
  },
  emptylist_Container: {
    backgroundColor: Colors.boldBlue,
    marginHorizontal: 25,
    padding: 23,
    marginTop: 80,
    borderRadius: 15,
  },
  emptylist_Heading: {
    color: Colors.warmNaturalType,
    ...Typography.OnboardingBranding,
  },
  emptylist_Underline: {
    marginTop: 15,
    textDecorationLine: "underline",
    ...Typography.Individualdescription,
    color: Colors.lightGreen,
  },

  // Program Screen Modal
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
  emptyText: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: "center",
    paddingHorizontal: 26,
    marginTop: 29,
  },
  emptyTextOne: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: "center",
    paddingHorizontal: 26,
    marginTop: 9,
  },
  emptyPathView: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  emptyImage: {
    width: "100%",
    height: 358,
  },
});
