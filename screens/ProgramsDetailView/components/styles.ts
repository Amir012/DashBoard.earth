import { Dimensions, Platform, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  // Impact Action Card
  impactActionContainer: {
    marginBottom: 25,
    marginTop: 25,
    borderRadius: 9,
    marginLeft: 16,
    marginRight: 13,
  },
  impactContainer: {
    borderRadius: 10,
    // marginLeft: 16,
    // marginRight: 13,
    backgroundColor: Colors.boldBlue,
    // marginTop: 22,
    height: 325,
  },
  impactImg: {
    width: 273,
    height: 143,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  impactTitle: {
    width: 223,
    alignSelf: "center",
    color: Colors.warmNaturalType,
    marginTop: 9,
  },
  impactDes: {
    width: 223,
    alignSelf: "center",
    color: Colors.warmNaturalType,
    marginTop: 8,
    marginBottom: 13,
  },
  impactDate: {
    color: Colors.boldBlue,
    position: "absolute",
    textAlign: "center",
    marginTop: 15,
    left: 4,
    width: 70,
  },

  // Object Card
  objectContainer: {
    backgroundColor: Colors.waterGreen,
    borderRadius: 10,
    marginVertical: 12.5,
  },
  objectRow: {
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  objectImg: {
    height: 80,
    width: 80,
    alignSelf: "center",
    borderRadius: 100,
  },
  objectSubHeading: {
    ...Typography.Bodyregular,
    marginTop: 8,
    marginBottom: 4,
  },
  objectTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginTop: 13,
  },
  objectDes: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginTop: 7,
  },
  objectView: {
    flex: 1,
    marginVertical: 10,
    marginLeft: 10,
  },
  objectName: {
    ...Typography.HeadingSmall,
    paddingBottom: 5,
    color: Colors.primaryGround900,
  },
  objectBorder: {
    borderWidth: 0.4,
    width: "100%",
    color: Colors.primaryGround900,
  },
  objectSubRow: {
    flexDirection: "row",
  },
  objectImpactUnitText: {
    textAlign: "center",
    paddingTop: 3,
    paddingLeft: 5,
    ...Typography.ImpactNumeric,
    color: Colors.primaryGround900,
  },
  objectVerticalBorder: {
    height: "100%",
    marginHorizontal: 10,
    width: 1,
    backgroundColor: Colors.primaryGround900,
  },
  objectImpactDes: {
    flex: 1,
    ...Typography.Label,
    paddingTop: 3,
    color: Colors.primaryGround900,
  },
  objectRichDes: {
    ...Typography.Label,
    color: Colors.primaryGround900,
    marginTop: 6,
  },

  // ProgramActionCard
  programActionContainer: {
    marginBottom: 25,
    marginTop: 25,
    height:261,
    backgroundColor:Colors.partner_tab_color_white,
    borderRadius: 10,
  },
  programActionSubContainer: {
    flexDirection: "row",
    borderRadius: 10,
  },
  ActionCard_text_Container:{
    paddingLeft:18,
    paddingRight:25,
   },
  programActionImageBackground: {
    width: "100%",
    marginBottom: 14,
  },
  programActionImage: {
    width: "100%",
    height: 123,
    resizeMode: "cover",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  programActionTitle: {
    color: Colors.primaryGround900,
    marginBottom: 5,
    textTransform: "none",
  },
  programActionDescription: {
    color: Colors.primaryGround900,
    marginBottom:18,
  },
  programActionButtonText: {
    textAlign: "center",
    textTransform: "uppercase",
    marginRight:10,
    letterSpacing:2,
  },
  UpdateStatusbar: {
    justifyContent: "center",
    paddingVertical:6,
    paddingHorizontal:12,
    borderRadius:10,
    flexDirection: "row",
    alignItems: "center",
  },
  UpdateUIMobileAction: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 100,
  },
  programActionTop: {
    flexDirection: "row",
    justifyContent:"flex-end",
    paddingHorizontal: 16,
    marginBottom: 13,
  },

  // Leader card style
  leaderTextTitle: {
    borderRadius: 45,
    textTransform: "uppercase",
    color: Colors.black,
  },
  leaderProfile: {
    marginBottom: 22,
    borderRadius: 15,
    marginHorizontal: 36,
    backgroundColor: Colors.boldBlue,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  leaderImage: {
    width: 90,
    height: 90,
    borderRadius: 100,
    marginLeft: 12,
    marginVertical: 17,
  },
  leaderView: {
    width: 90,
    height: 90,
    borderWidth: 2,
    borderColor: Colors.tagText,
    backgroundColor: Colors.contrastBlueNotForGround,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 45,
    marginLeft: 12,
    marginVertical: 17,
  },
  leaderContact: {
    color: Colors.lightGreen,
    textDecorationLine: "underline",
    marginTop: 10,
    marginBottom: 26,
  },

  // Who Completed Program
  whoCompletedImages: {
    flexDirection: "row",
    width: 150,
  },
  whoCompletedImage: {
    borderWidth: 2,
    borderColor: Colors.lowContrastGround800,
    borderRadius: 15,
    width: 15,
    height: 17,
    resizeMode: "cover",
  },
  whoCompletedText: {
    color: Colors.lightYellow,
    fontSize: 10,
    alignSelf: "center",
  },
  whoCompletedNoAvatarText: {
    textAlign: "center",
    fontSize: 10,
  },
  whoCompltedNoAvatar: {
    alignItems: "center",
    justifyContent: "center",
  },

  // Social Card
  socialMargin: {
    marginTop: 30,
  },
  socialTitle: {
    marginHorizontal: 26,
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  socialDes: {
    marginHorizontal: 26,
    marginTop: 7,
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
  },
  socialCard: {
    marginTop: 13,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 26,
    backgroundColor: Colors.newGroundGreen,
    borderRadius: 10,
    paddingVertical: 13,
    marginBottom: 50,
    height: 140,
  },
  socialImg: {
    width: 70,
    height: 70,
    borderRadius: 100,
  },
  socialDisplayName: {
    width: 70,
    height: 70,
    borderRadius: 100,
    backgroundColor: Colors.contrastBlueNotForGround,
    justifyContent: "center",
  },
  socialDisplayText: {
    alignSelf: "center",
    color: Colors.black,
    ...Typography.Bodybold,
  },
  socialName: {
    ...Typography.Label,
    color: Colors.warmNaturalType,
    alignSelf: "center",
    marginTop: 7,
  },
  socialTime: {
    ...Typography.formLabel,
    color: Colors.warmNaturalType,
  },
  socialDetail: {
    ...Typography.Bodybold,
    color: Colors.warmNaturalType,
    marginTop: 7,
  },
  socialRowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    position: "absolute",
    bottom: 0,
    marginBottom: 13,
  },
  socialImpact: {
    ...Typography.formLabel,
    color: Colors.lightYellow,
    paddingRight: 13,
    paddingLeft: 6,
    flex: 1,
  },
});

// MD Style For Program Leader
export const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.HeadingSmall,
    color: Colors.white,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading1: {
    ...Typography.Actiontitles,
    color: Colors.white,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  checkbox: {
    paddingBottom: 20,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.white,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  text: {
    ...Typography.Bodyregular,
    color: Colors.white,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});
