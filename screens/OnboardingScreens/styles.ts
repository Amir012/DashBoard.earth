import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Platform, StyleSheet } from "react-native";
const isAndroid = Platform.OS === "android";
export const styles = StyleSheet.create({
  // LA GET STARTED SCREEN
  LaGetStartedMain: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  logo: {
    alignItems: "center",
    marginRight: 30,
  },
  LaGetStartedHeader: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  LaGetStartedImg: {
    height: 431,
    width: "100%",
    position: "absolute",
    bottom: 0,
  },
  LaGetStartedDes: {
    ...Typography.OnboardingType,
    marginTop: 40,
    textAlign: "left",
    color: Colors.primaryGround900,
    textTransform: "none",
    paddingHorizontal: 26,
  },
  LaGetStartedButton: {
    position: "absolute",
    width: "88%",
    bottom: 123,
    alignSelf: "center",
    backgroundColor: Colors.activeButtonColor,
  },
  LaGetStartedBtn: {
    width: "88%",
    alignSelf: "center",
    position: "absolute",
    bottom: 52,
  },
  LaGetStartedSubTitle: {
    ...Typography.hyperLinkSmall,
    textDecorationLine: "underline",
    textAlign: "center",
    color: Colors.warmNaturalType,
  },

  // LA RESIDENT FIRST SCREEN

  LaFirstScreenBackImg: {
    height: "100%",
    width: "100%",
  },
  LaFirstScreenHeader: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  LaFirstScreenTitle: {
    ...Typography.OnboardingType,
    alignSelf: "center",
    textTransform: "none",
    marginHorizontal: 26,
  },
  LaFirstScreenButtonView: {
    marginHorizontal: 26,
  },

  // LA RESIDENT SIGN UP
  LaSignupMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaSignupBackButton: {
    marginTop: 52,
    marginHorizontal: 26,
    alignSelf: "flex-start",
  },
  LaSignupTitle: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
    marginTop: 26,
    textAlign: "center",
    color: Colors.warmNaturalType,
  },
  LaSignupInput: {
    marginTop: 22,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  LaSignupInputOne: {
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  LaSignupTermText: {
    ...Typography.hyperLinkSmall,
    marginTop: 20,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.warmNaturalType,
  },
  LaSignupLinkText: {
    ...Typography.hyperLinkSmall,
    textDecorationLine: "underline",
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.warmNaturalType,
  },
  LaSignupButton: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 97,
  },
  LaSignupButtonText: {
    color: Colors.primaryGround900,
  },

  // LA THANK YOU SCREEN
  LaThankyouMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaThankyouImg: {
    width: "100%",
    height: "100%",
  },
  LaThankyouBackBtn: {
    alignSelf: "flex-start",
    marginHorizontal: 26,
    marginTop: 52,
  },
  LaThankyouTitle: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
    color: Colors.warmNaturalType,
    marginTop: 30,
    textAlign: "center",
  },
  LaThankyouDes: {
    ...Typography.HeadingSmall,
    marginHorizontal: 100,
    color: Colors.warmNaturalType,
    marginTop: 13,
    textAlign: "center",
  },
  LaThankyouDetail: {
    ...Typography.HeadingSmall,
    marginHorizontal: 26,
    marginTop: 20,
    color: Colors.primaryGround900,
    textAlign: "center",
  },
  LaThankyouBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 20,
  },
  LaThankyouBtnText: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },

  //LA ONBOARDING CITY SCREEN
  LaCityMain: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  LaCityBackImg: {
    height: "100%",
    width: "100%",
    position: "absolute",
  },
  LaCityBackButton: {
    marginHorizontal: 26,
    alignSelf: "flex-start",
  },
  LaCityHeader: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
    marginTop: 26,
    textAlign: "center",
    color: Colors.mainlyGreen,
  },
  LaCityDes: {
    ...Typography.Bodybold,
    marginHorizontal: 26,
    marginTop: 20,
    textAlign: "center",
    color: Colors.primaryGround900,
  },
  LaCityInput: {
    marginHorizontal: 23,
  },
  LaCityBtn: {
    marginVertical: 26,
    width: "88%",
    alignSelf: "center",
    backgroundColor: Colors.lightGreen,
  },
  LaCityBtnText: {
    color: Colors.primaryGround900,
  },

  // App Update Screen
  updateHeader: {
    marginTop: 71,
  },
  updateContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  updateHeaderTitle: {
    ...Typography.SubHeader1,
    color: Colors.primaryGround900,
  },
  updateContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 15,
    marginTop: 65,
  },
  updateBottomContent: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 25,
    marginBottom: 58,
  },
  updateOnboardingText: {
    ...Typography.SubHeader1,
    textAlign: "center",
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textTransform: "none",
  },
  reloadButton: {
    width: "88%",
    alignSelf: "center",
    backgroundColor: Colors.activeButtonColor,
    position: "absolute",
    bottom: 52,
  },
  //OnboardingGetStarted New Screen
  Container: {
    backgroundColor: Colors.newGroundGreen,
    height: "100%",
    width: "100%",
  },
  background: {
    resizeMode: "contain",
    height: "80%",
    width: "100%",
    alignSelf: "center",
    marginTop: 80,
  },
  LanguageModalContainer: {
    zIndex: 1,
    marginHorizontal: 27,
    position: "absolute",
    right: 0,
  },
  Continue_Button: {
    backgroundColor: Colors.lightGreen,
    flexDirection: "row",
    alignItems: "center",
    width: 172,
    height: 40,
    borderRadius: 30,
    justifyContent: "center",
  },
  HeadingTitle: {
    ...Typography.SubHeader_Onboarding,
    color: Colors.warmNeutralGround,
    marginLeft: 35,
    width: isAndroid ? 230 : 245,
    position: "absolute",
    top: 19,
  },
  bottomAreaContainer: {
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: 24,
    alignItems: "center",
  },
  alreadyLoginButton: {
    width: "60%",
    color: Colors.warmNeutralGround,
    ...Typography.LineTextSmall,
  },
  continueButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  arrowButton: {
    backgroundColor: Colors.lightGreen,
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  arrowButton1: {
    backgroundColor: Colors.lightGreen,
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  Continuetext: {
    color: Colors.lightGreen,
    ...Typography.continueButton,
  },
  Continuetext1: {
    color: Colors.primaryGround900,
    ...Typography.continueButton,
  },
  GetStarted: {
    color: Colors.primaryGround900,
    ...Typography.continueButton,
  },
  onboardingContainer: {
    backgroundColor: Colors.warmNeutralGround,
    flex: 1,
    paddingTop: 50,
    paddingLeft: 28,
  },
  inerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
    marginTop: 20,
  },
  titleText: {
    fontSize: 16,
    marginLeft: 20,
    alignSelf: "center",
    color: Colors.error,
  },
  inerContainer1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
    marginTop: 10,
  },
  actionTrack: {
    color: Colors.primaryGround900,
    ...Typography.PrimaryHeading,
    width: "50%",
  },
  backarrow: {
    marginTop: 20,
  },
  continueBtnContainer: {
    alignItems: "center",
    marginVertical: 20,
    marginRight: 20,
    // marginHorizontal: 20,
    marginTop: 38,
  },
  Login: {
    marginTop: 16,
    color: Colors.primaryGround900,
    height: 40,
    width: 146,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "400",
  },
  container1: {
    backgroundColor: Colors.warmNeutralGround,
    flex: 1,
  },
  BackButton: {
    marginTop: 70,
    marginHorizontal: 30,
  },
  headingLabel: {
    ...Typography.OnboardingType,
    marginVertical: 30,
    paddingHorizontal: 30,
  },
  BkgImage: {
    height: 430,
    width: "100%",
  },
  ContantContainerFlat: {
    flexDirection: "row",
    marginHorizontal: isAndroid ? 5 : 15,
  },
  flatContainer: {
    marginTop: 290,
  },
  flatImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
    position: "absolute",
    marginLeft: 15,
  },
  flatText: {
    width: !isAndroid ? 90 : 85,
    marginTop: 60,
    textAlign: "center",
    ...Typography.SubHeader2,
    color: Colors.warmNeutralGround,
    height: 80,
  },
  NotLaresidentlink: {
    // justifyContent: "space-between",
    flexDirection: "column",
    alignItems: "center",
    marginVertical: 20,
    marginHorizontal: 30,
    marginTop: 62,
  },
  NotLaresidentText: {
    width: 182,
    height: 60,
    ...Typography.LineTextSmall,
    color: Colors.primaryGround900,
    marginTop: 10,
  },
  NotAnLaRas: {
    ...Typography.NotAnLA,
    color: Colors.primaryGround900,
    textDecorationLine: "underline",
    textAlign: "center",
  },
});

export const locationStyle = {
  description: {
    fontSize: 15,
    fontFamily: "Lato_400Regular",
    lineHeight: 17,
    color: Colors.primaryGround900,
  },
  separator: {
    backgroundColor: Colors.iconGray,
  },
  container: {
    marginTop: 40,
    width: "88%",
    borderRadius: 2,
    alignSelf: "center",
  },
  textInput: {
    height: 56,
    borderWidth: 1,
    justifyContent: "center",
    paddingLeft: 16,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.iconGray,
  },
};
