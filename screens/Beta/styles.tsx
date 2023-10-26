import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { StyleSheet, Dimensions, Platform } from "react-native";
export const styles = StyleSheet.create({
  main_container: {
    flexGrow: 1,
    backgroundColor: Colors.white,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  main_container_fork: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  main_container_fork3: {
    flexGrow: 1,
    paddingHorizontal: 20,
    backgroundColor: Colors.faloralWhite,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  LaSignupTitle: {
    paddingHorizontal: 25,
    paddingTop: 50,
    paddingBottom: 15,
    ...Typography.HomeScreen_heading,
    color:Colors.primaryGround900
  },
  viewStyle: {
    marginTop: 40,
    width: "100%",
    height: 270,
  },
  InputField: {
    borderWidth: 1,
    height: 48,
    borderRadius: 8,
    paddingLeft: 12,
    color: Colors.primaryGround900,
  },
  LaSignupButton: {
    marginHorizontal: 26,
    height:56,
    backgroundColor: Colors.primaryGround900,
    width: "88%",
    position: "absolute",
    bottom: "5%",
  },
  LaSignupMain: {
    backgroundColor: Colors.white,
  },
  LaSignupButtonText: {
    textTransform:'none',
    ...Typography.Timestamp,
    color: Colors.white,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  SignIncontainer: {
    paddingTop: 25,
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  list_text_fork_1:{
    color:Colors.primaryGround900,
    ...Typography.giloryMed_18_line_25,
  },
  list_text: {
    ...Typography.gilroy_medium,
    color:Colors.primaryGround900
  },
  welcome_detail_text:{
    ...Typography.gilorymed_15_line21,
    color:Colors.primaryGround900,
  },
  termsCondition_view_compost:{
    flex: 1,
    marginBottom:22,
  },
  termsCondition_view: {
    flex: 1,
    marginTop:50,
    marginBottom:10,
  },
  termsCondition_sub_view: {
    position: "absolute",
    bottom: "30%",
    alignSelf: "center",
  },
  get_started: {
    position: "absolute",
    bottom: "3%",
    width:"100%",
    paddingVertical:10,
    backgroundColor:'#FFFFFF40',
    justifyContent:'center'
  },
  list_text_fork_heading: {
    ...Typography.gilorymed_18_line25,
    color:Colors.primaryGround900
  },
  progrssBar: { justifyContent: "center", paddingLeft: "7%", flex: 1 },
  ForkImage: { height: 183, width: "100%", borderRadius: 12 },
  next_Icon: { flex: 1,height:64,width:64, justifyContent: "center",alignItems:'center' },
  fork_body_main: {
    paddingBottom:10,
    width: "100%",
    ...Typography.gilroysemi_28_line33,
    color:Colors.primaryGround900,
  },
  fork_body_3: {
    width: "100%",
    ...Typography.gilroysemi_28_line33,
    color:Colors.primaryGround900
  },
  fork_body_2: {
    ...Typography.gilroysemi_24_line28,
    paddingRight: 10,
    color:Colors.primaryGround900
  },
  fork3_text1: {
    width: "80%",
    ...Typography.dropdownText_deading,
    color: Colors.primaryGround900,
  },
  textDisplay_1: {
    marginTop:5,
    ...Typography.gilorybold_14_line20,
    color:Colors.primaryGround900
  },
  textDisplay_2: {
    paddingVertical: 5,
    ...Typography.gilroy_semibold_displayText,
    color:Colors.primaryGround900
  },
  IconMargin: { marginRight: 10 },
  bottomLine: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E8E4D9",
  },
  margin: { marginTop: 10 },
  main_view: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  Next_button: {
    position: "absolute",
    bottom: "15%",
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
    end: "1%",
  },
  Next_button_fork3: {
    position: "absolute",
    bottom: "4%",
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
    end: "6%",
  },
  fork_button: {
    height: 56,
    width:'48%',
    backgroundColor: "#2538371A",
    justifyContent: "center",
    alignItems: 'center',
    borderRadius: 100,
  },
  fork_button_something: {
    height: 56,
    width:'100%',
    backgroundColor: "#2538371A",
    justifyContent: "center",
    alignItems: 'center',
    borderRadius: 100,
    marginBottom:50,
  },
  fork_button_container: {
    marginTop: 30,
    marginBottom: 20,
    height: 56,
    width: "100%",
    flexDirection: "row",
    justifyContent: 'space-between'
  },
  Climate_button: {
    marginTop: 10,
    // marginBottom: 30,
    width: "85%",
    borderRadius: 30,
    height: 56,
    backgroundColor: Colors.primaryGround900,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  beta_button_text: { ...Typography.Description,color:Colors.primaryGround900 },
  main_text: {
    marginBottom: 8,
    paddingRight: 15,
  },
  main_text_fork2: {
    marginBottom: 10,
    paddingRight: 15,
  },
  text_main_container: { paddingVertical: 30 },
  beta_button: {
    width: "94%",
    borderRadius: 30,
    backgroundColor: "#FFFFFFE5",
    height: 45,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  back_button: { position: "absolute", start: 0 },
  backarrow: {
    paddingHorizontal: 30,
    paddingVertical: 40,
    width: "10%",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    paddingHorizontal: "13%",
  },
  Or_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    marginBottom:10,
    paddingHorizontal: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#000000B2",
    marginHorizontal: 10,
  },
  Compost_login_line: {
    flex: 1,
    height: 1,
    backgroundColor: "#D9D9D9",
    marginHorizontal: 10,
  },
  compost_login_text:{
    color: Colors.primaryGround900,
    ...Typography.gilroy_medium_fork_heading,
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
  LoginIn_scrollview: {
    flexGrow: 1,
  },
  scrollViewContainer: {
    flexGrow: 1,
  },
  Compost_button: {
    marginTop: 56,
    marginHorizontal: 25,
    backgroundColor: Colors.primaryGround900,
    height:56
  },
  button: {
    marginTop: 36,
    marginHorizontal: 15,
    backgroundColor: Colors.primaryGround900,
  },
  button_getStaeted: {
    backgroundColor: 'green',
    width: 48,
    justifyContent: "center",
    height: 48,
    borderRadius: 30,
    
  },
  getStarted_text: {
    color: Colors.secondary,
    ...Typography.ButtonCopy,
    paddingLeft: 5,
  },
  text_container: { flex: 1, justifyContent: "center",paddingHorizontal:15 },
  getStarted_text_beta: {
    color: Colors.white,
    ...Typography.Description,
    paddingLeft: 5,
  },
  logoContainer: {
    justifyContent: "center",
    alignSelf: "center",
    marginTop:40,
    marginBottom: 30,
  },
  buttonSocialLoginStyleSignUp: {
    alignSelf: "center",
    height: "100%",
    width: "100%",
    borderRadius: 30,
    borderWidth: 1,
    justifyContent: "center",
    borderColor: Colors.border_color,
    backgroundColor: Colors.white,
  },
  buttonSocialLoginStyleSignIn: {
    alignSelf: "center",
    height: "100%",
    width: "100%",
    borderRadius: 30,
    borderWidth: 1,
    justifyContent: "center",
    borderColor: Colors.login_button_Color,
    backgroundColor: Colors.white,
  },
  buttonTextSocial: {
    fontSize: 18,
    fontFamily: "gilroy-bold",
    lineHeight: 18,
    marginHorizontal: 20,
    color: Colors.primaryGround900,
  },
  SignUp_Heading: {
    paddingHorizontal:20,
    ...Typography.gilroy_semibold_2,
    textAlign: "center",
    marginBottom: "7%",
    color:Colors.primaryGround900
  },
  buttonTextSocialApple: {
    fontSize: 18,
    fontFamily: "gilroy-bold",
    lineHeight: 18,
    marginHorizontal: 20,
    color: Colors.primaryGround900,
  },
  LaSignupTermText1: {
    ...Typography.Beta_terms_condition,
    color:Colors.primaryGround900
  },
  Main_Logo: {
    height: 65,
    width: 65,
  },
  buttonText: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },
  buttonTextCompost: {
    ...Typography.Actiontitles,
    color: Colors.white,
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
  Welcome: {
    ...Typography.gilroy_semibold_2,
    alignSelf: "center",
    paddingTop: 65,
    textTransform: "none",
    marginTop: 10,
    color: Colors.primaryGround900,
  },
  sub_header: {
    ...Typography.gilroy_medium_fork_heading,
    alignSelf: "center",
    marginTop: 25,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  headerText: {
    ...Typography.ButtonCopy,
    alignSelf: "center",
    marginTop: 25,
    marginBottom: 20,
    color: Colors.primaryGround900,
  },
  getstarted_container: { width: "85%", alignSelf: "center" },

  // SignUp screen
  titleText: {
    fontSize: 16,
    marginLeft: 20,
    alignSelf: "center",
    color: Colors.error,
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

  header_view: {
    marginHorizontal: "1%",
    marginTop: "10%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  back_button_view: { position: "absolute", start: 0 },
  back_button_touch: {
    height: 30,
    width: 30,
    alignItems: "center",
    justifyContent: "center",
  },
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
  sub_container: { marginTop: Platform.OS === "ios" ? "5%" : "3%" },
  header_container: {
    marginTop: Platform.OS === "ios" ? "10%" : "12%",
    flexDirection: "row",
  },
  welcome_compost_header: {
    paddingHorizontal:18,
    marginTop: Platform.OS === "ios" ? "10%" : "12%",
    flexDirection: "row",
  },
  BinLogo: {
    height: 176,
    width: 176,
    justifyContent: "center",
    alignSelf: "center",
  },
  textView: {
    marginTop: 19,
    paddingHorizontal: 20,
    marginBottom: 22,
  },
  beta_welcome_header: {
    marginTop: 10,
    ...Typography.gilory_24_line28,
    color: Colors.primaryGround900,
  },
  beta_welcome_header_2:{
    marginTop:5,
    ...Typography.gilory_24_line28,
    color: Colors.primaryGround900,
  },
  notLaflow:{
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    marginHorizontal: 26,
    marginBottom: 20,
    marginTop: "8%",
  },
  Login:{
    ...Typography.NotAnLA,
    color:Colors.primaryGround900,
    justifyContent:'center',
  }
});

export const verticalOffset = Platform.OS === "android" ? -150 : -225;
