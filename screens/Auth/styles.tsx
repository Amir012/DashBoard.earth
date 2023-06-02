// import Colors from 'constants/Colors';
// import Typography from 'constants/Typography';
// import { StyleSheet } from 'react-native';

// export const styles = StyleSheet.create({
//   SignIncontainer: {
//     paddingTop: 15,
//     flex: 1,
//     backgroundColor: Colors.warmNeutralGround,
//   },
//   screen: {
//     paddingTop: 40,
//     flex: 1,
//   },
//   scrollView: {
//     paddingHorizontal: 25,
//     flex: 1,
//   },
//   scrollViewContainer: {
//     justifyContent: 'center',
//     flexGrow: 1,
//   },
//   button: {
//     marginTop: 26,
//     marginHorizontal: 15,
//     backgroundColor: Colors.activeButtonColor,
//   },
//   buttonText: {
//     ...Typography.ButtonCopy,
//     color: Colors.primaryGround900,
//   },

//   // Forgot screen
//   forgotScrollViewContainer: {
//     justifyContent: 'space-between',
//     flexGrow: 1,
//   },
//   forgotTitle: {
//     fontSize: 15,
//     color: Colors.black,
//     textAlign: 'center',
//   },
//   forgotInput: {
//     marginBottom: 24,
//   },
//   forgotButton: {
//     marginBottom: 15,
//     backgroundColor: Colors.lightGreen,
//   },

//   // send Email
//   sendEmailContainer: {
//     flex: 1,
//     backgroundColor: Colors.warmNeutralGround,
//   },

//   // SignUp screen
//   LaSignupMain: {
//     backgroundColor: Colors.warmNeutralGround,
//   },
//   LaSignupBackButton: {
//     marginTop: 15,
//     marginHorizontal: 26,
//     alignSelf: 'flex-start',
//   },
//   LaSignupTitle: {
//     ...Typography.Headinglarge,
//     marginHorizontal: 26,
//     marginTop: 26,
//     textAlign: 'center',
//     color: Colors.primaryGround900,
//   },
//   LaSignupInput: {
//     marginTop: 22,
//     marginHorizontal: 26,
//     color: Colors.primaryGround900,
//   },
//   LaSignupInputOne: {
//     marginHorizontal: 26,
//     color: Colors.primaryGround900,
//   },
//   LaSignupTermText: {
//     ...Typography.formLinks,
//     marginHorizontal: 26,
//     textAlign: 'center',
//     color: Colors.primaryGround900,
//   },
//   LaSignupLinkText: {
//     ...Typography.formLinks,
//     textDecorationLine: 'underline',
//     marginTop: 4,
//     marginHorizontal: 26,
//     textAlign: 'center',
//     color: Colors.primaryGround900,
//   },
//   LaSignupButton: {
//     marginHorizontal: 26,
//     backgroundColor: Colors.lightGreen,
//     width: '88%',
//     // marginTop: 90
//     position: 'absolute',
//     bottom: 60
//   },
//   LaSignupButtonText: {
//     ...Typography.ButtonCopy,
//     color: Colors.primaryGround900,
//   },

//   // WELCOME SCREEN
//   LaAddressMain: {
//     flex: 1,
//     backgroundColor: Colors.warmNeutralGround,
//   },
//   LaAddressScroll: {
//     flexGrow: 1,
//     backgroundColor: Colors.warmNeutralGround,
//   },
//   LaAddressBackButton: {
//     marginHorizontal: 26,
//     marginTop: 52,
//     alignSelf: 'flex-start',
//   },
//   LaAddressTitle: {
//     ...Typography.Headinglarge,
//     textAlign: 'center',
//     marginTop: 26,
//     marginHorizontal: 26,
//     color: Colors.primaryGround900,
//   },
//   LaAddressDes: {
//     ...Typography.hyperLinkSmall,
//     color: Colors.primaryGround900,
//     marginHorizontal: 26,
//     marginTop: 16,
//     textAlign: 'center',
//   },
//   LaAddressRowView: {
//     marginTop: 92,
//     marginHorizontal: 23,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   LaAddressInputApt: {
//     ...Typography.Bodyregular,
//     width: '57%',
//     height: 56,
//   },
//   LaAddressInputZip: {
//     ...Typography.Bodyregular,
//     height: 56,
//     width: '37%',
//   },
//   LaAddressSubTitle: {
//     ...Typography.Bodyregular,
//     marginHorizontal: 26,
//     marginTop: 40,
//     textAlign: 'center',
//     textDecorationLine: 'underline',
//   },
//   zipErrorText: {
//     ...Typography.memberText,
//     color: Colors.error,
//     marginTop: 5,
//     marginHorizontal: 26
//   },
//   LaAddressImg: {
//     width: 370,
//     alignSelf: 'flex-end',
//     marginTop: 80,
//   },
//   LaAddressBtn: {
//     backgroundColor: Colors.lightGreen,
//     top: 550,
//     width: '88%',
//     alignSelf: 'center',
//     position: 'absolute',
//   },
// });

// export const locationStyle = StyleSheet.create({
//   description: {
//     fontSize: 15,
//     fontFamily: 'Lato_400Regular',
//     lineHeight: 17,
//     color: Colors.primaryGround900,
//   },
//   separator: {
//     backgroundColor: Colors.iconGray,
//   },
//   container: {
//     marginTop: 30,
//     width: '88%',
//     position: 'absolute',
//     alignSelf: 'center',
//     borderRadius: 2,
//     marginBottom: 50,
//   },
//   listView: {
//     height: 150,
//   },
//   textInput: {
//     height: 56,
//     borderWidth: 1,
//     justifyContent: 'center',
//     paddingLeft: 16,
//     backgroundColor: Colors.warmNeutralGround,
//     borderColor: Colors.iconGray,
//   },
// });

import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  SignIncontainer: {
    //paddingTop: 15,
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  backarrow: {
    paddingHorizontal: 30,
    paddingVertical: 40,
    width: "10%",
  },
  screen: {
    paddingTop: 30,
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: 25,
    flex: 1,
  },
  scrollViewContainer: {
    justifyContent: "center",
    flexGrow: 1,
  },
  button: {
    marginTop: 26,
    marginHorizontal: 15,
    backgroundColor: Colors.lightGreen,
  },
  buttonSocialLoginStyle: {
    marginTop: 20,
    borderWidth: 0.5,
    marginHorizontal: 15,
    backgroundColor: Colors.white,
  },
  buttonSocialLoginStyleSignUp: {
    marginTop: 10,
    borderWidth: 0.5,
    marginHorizontal: 25,
    backgroundColor: Colors.white,
  },
  logoContainer: {
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 12,
    marginTop: -15,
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
    marginTop: 40,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  WelcomText: {
    ...Typography.OnboardingType,
    alignSelf: "center",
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
    ...Typography.Lato_700Bold,
    alignSelf: "center",
    marginVertical: 20,
    paddingHorizontal: 20,
    color: Colors.primaryGround900,
  },
  buttonTextSocial: {
    fontSize: 15,
    fontFamily: "gilroy-bold",
    lineHeight: 20,
    marginHorizontal: 20,
    color: Colors.primaryGround900,
  },
  buttonTextSocialApple: {
    fontSize: 15,
    fontFamily: "gilroy-bold",
    lineHeight: 20,
    marginHorizontal: 15,
    color: Colors.primaryGround900,
  },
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
    marginTop: 40,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaSignupBackButton: {
    marginHorizontal: 20,
    width: 35,
    padding: 10,
  },
  LaSignupTitle: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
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
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: "center",
    color: Colors.primaryGround900,
    fontStyle: "italic",
    fontWeight: "bold",
  },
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
    fontStyle: "italic",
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
  },
  //GetEmailScreen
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
  //SignupSocialEmail
  containerSignupSocialEmail: {
    justifyContent:'space-around',
    backgroundColor: Colors.warmNeutralGround,
    flexGrow: 1,
  },
  ImageContainer: {
    width: "100%",
    position: "absolute",
    height: 270,
  },
  LanguageContainer: {
    marginHorizontal: 26,
    marginTop: 60,
  },
  LogoDefault: {
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
    marginTop: -20,
  },
  textView: {
    marginTop: 75,
    alignSelf: "center",
    paddingHorizontal: 16,
  },
  WelcomeText: {
    ...Typography.HeadingLanding,
    textAlign: "center",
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
    ...Typography.Headingsimple,
    textAlign: "center",
    color: Colors.primaryGround900,
    marginTop: 20,
  },
  findInertext: {
    paddingHorizontal: 16,
    marginTop: 16,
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
    marginTop: 32,
  },
  termCondition: {
    color: Colors.warmNeutralGround,
    ...Typography.Individualdescription,
    alignSelf: "center",
    textAlign: "center",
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
