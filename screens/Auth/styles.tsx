import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform } from "react-native";
export const styles = StyleSheet.create({
  main_container: { flex: 1 },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  SignIncontainer: {
    paddingTop: 25,
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  beta_button_1: {
    width: "98.7%",
    borderRadius: 30,
    backgroundColor: "#FFFFFFE5",
    height: 45,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  betaButton: {
    width: '100%',
    borderRadius: 30,
    backgroundColor: "#b0b1ac99",
    height: 48,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  blurOuter: {
    width: '100%',
    borderRadius: 30,
    height: 48,
    overflow: 'hidden',
    marginTop: 10,
  },
  blurInner: {
    height: 48,
    backgroundColor:"#FFFFFF40",
    justifyContent: "center",
    alignItems: "center",
  },
  viewStyle: {
    marginTop: 40,
    width: "100%",
    height: 170,
  },
  main_view: {
    textTransform: "none",
    alignSelf: "center",
    color: Colors.mainlyGreen,
    marginTop: "5%",
  },
  termsCondition_view: {
    position: "absolute",
    width: "90%",
    bottom: 30,
    alignSelf: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  header_social_signup: {
    marginHorizontal: 20,
    marginTop: "13%",
    marginBottom: "5%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    marginHorizontal: 20,
    marginTop: "13%",
    marginBottom: "10%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  back_button: { position: "absolute", start: 0 },
  backarrow: {
    paddingHorizontal: 30,
    paddingVertical: 40,
    width: "10%",
  },
  back_icon: {
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  progressbar: { width: 186, height: 8 },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    paddingHorizontal: "13%",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#000000B2",
    marginHorizontal: 10,
  },
  orText: {
    fontSize: 16,
    color: "#000000B2",
  },
  gradient_view: {
    borderRadius: 14,
    width: "90%",
    marginHorizontal: 25,
    alignSelf: "center",
    justifyContent: "center",
  },
  screen: {
    paddingTop: 30,
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: 15,
    flex: 1,
  },
  scrollViewContainer: {
    flexGrow: 1,
  },
  button: {
    marginTop: 36,
    marginHorizontal: 15,
    backgroundColor: Colors.lightGreen,
  },
  button_getStaeted: {
    backgroundColor: Colors.lightGreen,
    width: "100%",
    justifyContent: "center",
    height: 48,
    borderRadius: 30,
  },
  getStarted_text: {
    color: Colors.secondary,
    ...Typography.Coompost_welcome_button,
    paddingLeft: 5,
  },
  getStarted_text_button: {
    color: Colors.primaryGround900,
    paddingVertical: 10,
    ...Typography.Coompost_welcome_button,
    paddingLeft: 5,
  },
  explore_text: {
    color: Colors.white,
    ...Typography.ButtonCopy,
  },
  buttonSocialLoginStyle: {
    borderColor: Colors.iconGray,
    height: "98.2%",
    width: "99.4%",
    alignSelf: "center",
    borderRadius: 30,
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  buttonSocialLoginStyleSignUp: {
    alignSelf: "center",
    height: "97%",
    width: "99.4%",
    borderRadius: 30,
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  logoContainer: {
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 12,
  },
  Main_Logo: {
    height: 65,
    width: 65,
  },
  buttonText: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },
  orCenterText: {
    ...Typography.memberNumbers,
    alignSelf: "center",
    marginTop: 25,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  WelcomText: {
    ...Typography.OnboardingType,
    alignSelf: "center",
    paddingTop: 65,
    textTransform: "none",
    marginTop: 10,
    color: Colors.primaryGround900,
  },
  headerText: {
    ...Typography.ButtonCopy,
    alignSelf: "center",
    marginTop: 25,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  headerTextSignUp: {
    ...Typography.gilroy_medium2,
    alignSelf: "center",
    marginVertical: 20,
    paddingHorizontal: 40,
    color: Colors.primaryGround900,
    textAlign: "center",
  },
  buttonTextSocial: {
    fontSize: 15,
    fontFamily: "gilroy-bold",
    lineHeight: 20,
    marginHorizontal: 20,
    color: Colors.iconGray,
  },
  buttonTextSocialApple: {
    fontSize: 15,
    fontFamily: "gilroy-bold",
    lineHeight: 20,
    marginHorizontal: 15,
    color: Colors.iconGray,
  },
  notLA: {
    paddingHorizontal: 20,
    flex: 1,
    justifyContent: "center",
    alignSelf: "center",
  },
  getstarted_container: { width: "85%", alignSelf: "center" },
  // Forgot screen
  forgotScrollViewContainer: {
    justifyContent: "space-between",
    flexGrow: 1,
  },
  forgotTitle: {
    fontSize: 15,
    color: Colors.black,
    textAlign: "center",
  },
  forgotInput: {
    marginBottom: 24,
  },
  forgotButton: {
    marginBottom: 15,
    backgroundColor: Colors.lightGreen,
  },

  // send Email
  sendEmailContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },

  // SignUp screen
  titleText: {
    fontSize: 16,
    marginLeft: 20,
    alignSelf: "center",
    color: Colors.error,
  },
  LaSignupMain: {
    backgroundColor: Colors.warmNeutralGround,
  },
  LaSignupMainSocial: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  LaSignupBackButton: {
    marginHorizontal: 20,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  LaSignupTitle: {
    ...Typography.HomeScreen_location_heading,
    marginHorizontal: 26,
    paddingVertical: 8,
    textAlign: "center",
    color: Colors.primaryGround900,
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
    ...Typography.formLinks,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.primaryGround900,
  },
  LaSignupTermText1: {
    fontSize: 10,
    lineHeight: 12,
    marginTop: 4,
    textAlign: "center",
    color: Colors.primaryGround900,
    fontWeight: "bold",
  },
  termsCondition_sub_view: { height: 30, width: "95%" },
  LaSignupLinkText: {
    ...Typography.formLinks,
    textDecorationLine: "underline",
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.primaryGround900,
  },
  LaSignupLinkText1: {
    fontSize: 14,
    lineHeight: 20,
    textDecorationLine: "underline",
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.primaryGround900,
    fontWeight: "bold",
  },
  alreadyAccount: {
    ...Typography.formLinks,
    textAlign: "center",
    alignSelf: "center",
    position: "absolute",
    bottom: 60,
    color: Colors.white,
    marginVertical: 10,
  },
  notHaveAccount: {
    ...Typography.formLinks,
    alignSelf: "center",
    color: Colors.primaryGround900,
    marginTop: 10,
  },
  LaSignupButton: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    width: "88%",
    // marginTop: 90
    position: "absolute",
    bottom: 60,
  },
  LaSignupButtonText: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },

  // WELCOME SCREEN
  LaAddressMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaAddressScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaAddressBackButton: {
    marginHorizontal: 26,
    marginTop: 52,
    alignSelf: "flex-start",
  },
  LaAddressTitle: {
    ...Typography.Headinglarge,
    textAlign: "center",
    marginTop: 26,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  LaAddressDes: {
    ...Typography.hyperLinkSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 16,
    textAlign: "center",
  },
  LaAddressRowView: {
    marginTop: 92,
    marginHorizontal: 23,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  LaAddressInputApt: {
    ...Typography.Bodyregular,
    width: "57%",
    height: 56,
  },
  LaAddressInputZip: {
    ...Typography.Bodyregular,
    height: 56,
    width: "37%",
  },
  LaAddressSubTitle: {
    ...Typography.Bodyregular,
    marginHorizontal: 26,
    marginTop: 40,
    textAlign: "center",
    textDecorationLine: "underline",
  },
  notLaFlow: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    marginHorizontal: 26,
    marginBottom: 20,
    marginTop: "4%",
  },
  LaAddressSubTitlesocial: {
    ...Typography.Bodyregular,
    textDecorationLine: "underline",
    textAlign: "center",
    color: Colors.waterGreen,
  },
  NotanLACOntainer: {
    marginHorizontal: 36,
    marginTop: 150,
  },
  zipErrorText: {
    ...Typography.memberText,
    color: Colors.error,
    marginTop: 5,
    marginHorizontal: 26,
  },
  containerStyle: {
    alignItems: "center",
    backgroundColor: "transparent",
    marginBottom: 235,
  },
  modalContainer: {
    width: "99%",
    height: 255,
    borderRadius: 15,
    backgroundColor: Colors.secondrySkyGround,
  },
  Modalclose: {
    flexDirection: "row-reverse",
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingVertical: 15,
  },
  modalDescription: {
    ...Typography.welcomelocationpopup,
    marginHorizontal: 40,
    paddingTop: 10,
    color: Colors.black,
  },
  okay: {
    padding: 10,
    color: Colors.black,
    paddingHorizontal: 15,
  },
  okButton: {
    backgroundColor: Colors.lightGreen,
    alignSelf: "flex-end",
    margin: 20,
    // paddingTop:20,
    marginTop: 25,
    borderRadius: 5,
  },

  LaAddressImg: {
    width: 370,
    alignSelf: "flex-end",
    marginTop: 80,
  },
  LaAddressBtn: {
    backgroundColor: Colors.lightGreen,
    top: 550,
    width: "88%",
    alignSelf: "center",
    position: "absolute",
  },
  SkipAdress: {
    textDecorationLine: "underline",
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  SkipAdressContainer: {
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 15,
    padding: 10,
  }, //GetEmailScreen
  Container: {
    marginHorizontal: 5,
    paddingVertical: 30,
    backgroundColor: Colors.warmNeutralGround,
    flex: 1,
  },
  messageText: {
    color: Colors.error,
    ...Typography.hyperLinkSmall,
    marginHorizontal: 20,
    // textAlign: 'center',
    marginTop: 27,
    marginBottom: 8,
  },
  textInput: {
    marginVertical: 8,
    marginHorizontal: 21,
    height: 55,
  },
  customErrorMessage: {
    color: "red",
    marginLeft: 25,
    marginTop: 2,
  },
  // containerSignupSocialEmail: {
  //   flexGrow: 1,
  //   backgroundColor: Colors.warmNeutralGround,
  // },
  verticalOffset: {},
  ImageContainer: {
    width: "100%",
    position: "absolute",
    height: 270,
  },
  LanguageContainer: {
    marginHorizontal: 26,
    marginTop: 50,
  },
  LogoDefault: {
    marginTop: Platform.OS === "ios" ? "20%" : "16%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  textView: {
    marginTop: "7%",
    alignSelf: "center",
    paddingHorizontal: 16,
  },
  WelcomeText: {
    ...Typography.Headinglarge,
    alignSelf: "center",
    width: 343,
    textAlign: "center",
    letterSpacing: 0.42,
    paddingTop: 10,
    color: Colors.primaryGround900,
  },
  GuideForClimateText: {
    ...Typography.Headingsimple,
    textAlign: "center",
    color: Colors.black,
    marginTop: 20,
    paddingHorizontal: 50,
  },
  findText: {
    textAlign: "center",
    alignSelf: "center",
    paddingHorizontal: 10,
    color: Colors.primaryGround900,
    ...Typography.gilroy_medium20,
    marginTop: 25,
    marginBottom: "10%",
  },
  StartedButton: {
    backgroundColor: Colors.lightGreen,
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    height: 50,
    borderRadius: 30,
    marginTop: 32,
  },
  StartedButtonText: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },
  loginButton: {
    alignSelf: "center",
    marginTop: 52,
  },
  // Location
  searchContainerLocation: {
    marginTop: 20,
    flexDirection: "row",
    width: "80%",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
    backgroundColor: Colors.warmNaturalType,
  },
  searchContainerFocusedLocation: {
    backgroundColor: Colors.lightGreen,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  searchIconInsideLocationdropdown: {
    paddingRight: 30,
    paddingHorizontal: 10,
  },
  inputLocation: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  resultsContainerLocation: {
    backgroundColor: Colors.warmNaturalType,
    width: "80%",
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    alignSelf: "center",
    borderTopWidth: 0.3,
    borderTopColor: Colors.BorderColor,
    paddingHorizontal: 10,
  },
  resultItemsLocation: {
    paddingHorizontal: 10,
    marginVertical: 15,
  },

  bottomBackgroundLayera: {
    position: "absolute",
    bottom: "6%",
    alignSelf: "center",
    width: "100%",
    // zIndex: -1,
    // bottom:
    //   screenHeight > 500 && screenHeight <= 600
    //     ? 65
    //     : screenHeight > 600 && screenHeight <= 650
    //     ? 45
    //     : screenHeight > 650 && screenHeight <= 700
    //     ? 25
    //     : screenHeight > 700 && screenHeight <= 750
    //     ? 20
    //     : screenHeight > 750 && screenHeight <= 800
    //     ? -40
    //     : screenHeight > 800 && screenHeight <= 830
    //     ? -100
    //     : screenHeight > 830 && screenHeight <= 860
    //     ? -130
    //     : screenHeight > 860 && screenHeight <= 900
    //     ? -150
    //     : screenHeight > 900 && screenHeight <= 1000 // Galaxy S23 condition
    //     ? -175
    //     : screenHeight > 1000 && screenHeight <= 1110 // Galaxy A8 condition
    //     ? -230
    //     : -225,
  },
  notLaText: {
    color: Colors.warmNaturalType,
    ...Typography.NotLA,
  },
  Login: {
    color: Colors.warmNaturalType,
    ...Typography.markDownH3,
  },
  termCondition: {
    color: Colors.warmNeutralGround,
    ...Typography.terms_condition,
    width: 168,
    alignSelf: "center",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  login_link_AnonymousUser_modal: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.black,
  },
  termConditionLink: {
    position: "absolute",
    bottom: 80,
    color: Colors.warmNeutralGround,
    ...Typography.Individualdescription,
    paddingHorizontal: 80,
    alignSelf: "center",
    textAlign: "center",
  },
  termConditionSecond: {
    textDecorationLine: "underline",
    alignSelf: "center",
    ...Typography.Individualdescription,
    paddingHorizontal: 80,
    color: Colors.warmNeutralGround,
    position: "absolute",
    bottom: 55,
  },
  back_logo: {
    height: 34,
    width: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  dropdownContainer: {
    width: "90%",
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 5,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: "row",
    paddingVertical: 5,
    marginTop: 30,
  },
  itemText: { color: "#222" },
  textInputContainer: {
    padding: 12,
    color: Colors.black,
    ...Typography.ButtonCopy,
  },
  itemContainer: {
    elevation: 2,
    marginTop: 5,
    maxHeight: 120,
  },
});

export const locationStyle = StyleSheet.create({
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
    marginTop: 30,
    width: "88%",
    position: "absolute",
    alignSelf: "center",
    borderRadius: 2,
    marginBottom: 50,
  },
  listView: {
    height: 150,
  },
  textInput: {
    height: 56,
    borderWidth: 1,
    justifyContent: "center",
    paddingLeft: 16,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.iconGray,
  },
});

export const userIntrestStyle = StyleSheet.create({
  container: {
    backgroundColor: Colors.warmNeutralGround,
    flex: 1,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
    // paddingTop: 20,
  },
  back_button_view: { position: "absolute", start: 0 },
  back_button_touch: {
    height: 30,
    width: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  progressbar: { width: 186, height: 8, marginLeft: -10 },
  main_view: {
    flexGrow: 1,
    marginTop: 30,
    alignSelf: "center",
    marginLeft: 10,
  },
  header_view: {
    marginHorizontal: "3%",
    marginTop: "10%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  climate_selected: {
    flexDirection: "column",
    alignSelf: "center",
    justifyContent: "center",
    width: "98%",
    height: "97%",
    alignItems: "center",
    borderRadius: 14,
    backgroundColor: Colors.white,
  },
  climate_container: {
    flexDirection: "column",
    alignSelf: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    alignItems: "center",
    borderRadius: 14,
    backgroundColor: "#f9f6ea",
  },
  gradient_view: {
    borderRadius: 14,
    height: "100%",
    width: "100%",
    alignSelf: "center",
    justifyContent: "center",
  },
  progress_view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  IntesetClick: {
    backgroundColor: "#f9f6ea",
    borderWidth: 2,
    borderColor: "transparent",
    borderRadius: 14,
  },
  IntersetView: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: "#D6D3C8",
    borderRadius: 14,
  },
  backButtonContainer: {
    position: "absolute",
    top: "-88%",
  },
  backButtonlogo: {
    fontSize: 25,
  },
  skipTextContainer: {
    color: Colors.mainlyGreen,
    fontSize: 16,
    alignSelf: "center",
    justifyContent: "center",
    lineHeight: 17,
    textDecorationLine: "underline",
  },
  buttondisable: {
    marginTop: 40,
    backgroundColor: "#ACEBCF",
    width: "83%",
    alignSelf: "center",
  },
  buttonContainer: {
    marginVertical: 20,
    marginTop: 40,
    ...Typography.ButtonCopy,
    backgroundColor: Colors.lightGreen,
    width: "83%",
    alignSelf: "center",
  },
  headerContainer: {
    flex: 1,
    marginTop: 10,
    flexDirection: "row",
  },
  header_climate: {
    height: 10,
    width: 186,
  },
  headingContainer: {
    width: "99%",
    marginTop: 30,
  },
  titleText: {
    paddingHorizontal: 16,
    ...Typography.OnboardingType,
    flex: 1,
    color: Colors.mainlyGreen,
  },
  subHeading: {
    ...Typography.gilroy_medium2,
    marginVertical: 10,
    color: Colors.mainlyGreen,
  },
  listContainer: {
    width: "44%",
    height: 120,
    marginHorizontal: 9,
    marginTop: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  userIntrestImage: {
    height: 60,
    width: 70,
    resizeMode: "contain",
    marginBottom: 10,
  },
  userIntrestText: {
    textAlign: "center",
    paddingHorizontal: 10,
    ...Typography.gilroy_semibold,
    color: Colors.mainlyGreen,
  },
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
