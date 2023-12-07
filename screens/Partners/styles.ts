import { Platform, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  //localPartner
  conntainer: {
    paddingTop: "1%",
    backgroundColor:Colors.fff_white,
    flex: 1,
  },
  individualPartnerContainer: {
    paddingTop: Platform.OS === "android" ? "13%" : "10%",
    backgroundColor:Colors.fff_white,
    flex: 1,
  },
  header:{height:45,backgroundColor:Colors.white,width:"100%"},
  flatlistoutercontainer: {
    paddingHorizontal: 25,
    alignSelf:'center',
  },
  flatInercontainer: {
    backgroundColor: Colors.partner_tab_color_white,
    width:'96%',
    marginVertical: 10,
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignSelf:'center',
    borderRadius: 10,
    borderColor:'#3C3C3C',
    borderWidth:0.5,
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
    marginTop:32,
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
    paddingHorizontal:15,
  },
  //IndividualPartner
  backButton: {
    marginHorizontal:5,
    height:44,
    width:44,
    justifyContent:'center',
    alignItems:'center'
  },
  morePathSubContainer: {
    backgroundColor:Colors.partner_tab_color_white,
    borderTopLeftRadius:11,
    borderTopRightRadius:11,
    width: "100%",
    alignSelf: "center",
    marginTop: 1,
  },
  morePathImage: {
    width: "100%",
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
    borderWidth:0.5
  },
  animatedImage_IndividualPartner: {
    height: 64,
    width: 64,
    borderWidth:0.5,
    borderRadius: 64,
    justifyContent: "center",
    marginTop:15,
    alignSelf:'center',
  },
  titleView: {
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: "center",
    backgroundColor: Colors.white,
    alignItems: "center",
    borderWidth:0.5
  },
  Individual_partner_Icon: {
    height: 60,
    width: 60,
    borderRadius: 30,
    justifyContent: "center",
    backgroundColor: Colors.white,
    alignItems: "center",
    alignSelf:'center',
    borderWidth:0.5
  },
  nameTitle: {
    fontSize: 15,
    color: Colors.black,
  },
  morePathTitle: {
    marginHorizontal: 24,
    marginTop: 15,
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  morePathDescription: {
    ...Typography.Gilorymed_16_line17,
    marginHorizontal: 24,
    color: Colors.primaryGround900,
    marginTop: 10,
    marginBottom: 19,
  },
  morePathBtn: {
    backgroundColor: Colors.partner_tab_color_white,
    marginBottom:16,
    borderWidth:1,
    borderColor:Colors.primaryGround900,
    height: 40,
    marginHorizontal:24,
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
  headerTitle_Individual: {
    paddingHorizontal: 26,
    ...Typography.gilroysemi_28_line33,
    color: Colors.primaryGround900,
    alignSelf:'center',
    textAlign:'center',
    marginTop: 12,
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
    marginTop: 4,
    width:290,
    alignSelf:'center',
  },
  individualTextTitle: {
    textAlign:"left",
    color: Colors.primaryGround900,
    ...Typography.gilroy_semibold15_line20,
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
