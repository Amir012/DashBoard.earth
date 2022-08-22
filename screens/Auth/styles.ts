import Colors from 'constants/Colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  SignIncontainer: {
    paddingTop: 15,
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  ForgotLink: {
    color: Colors.tagText,
    marginTop: 20,
  },
  underline: {
    textDecorationLine: 'underline',
    color: Colors.lowContrastGround800,
  },
  screen: {
    paddingTop: 40,
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: 25,
    flex: 1,
  },
  scrollViewContainer: {
    justifyContent: 'center',
    flexGrow: 1,
  },
  input: {
    marginTop: 20,
  },
  button: {
    marginTop: 26,
    marginHorizontal: 15,
    backgroundColor: Colors.activeButtonColor,
  },
  buttonText: {
    color: Colors.primaryGround900,
  },

  // Forgot screen
  forgotScrollViewContainer: {
    justifyContent: 'space-between',
    flexGrow: 1,
  },
  forgotTitle: {
    fontSize: 15,
    color: Colors.black,
    textAlign: 'center',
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
  signupScreen: {
    flex: 1,
  },
  signupScrollContainer: {
    flexGrow: 1,
    paddingTop: 23,
  },
  signupInputText: {
    color: Colors.lowContrastGround800,
  },
  signupButton: {
    marginTop: 119,
    backgroundColor: Colors.activeButtonColor,
    marginBottom: 52,
  },
  signupTermsText: {
    textAlign: 'center',
    color: Colors.primaryGround900,
    marginHorizontal: 15,
    marginTop: 52,
  },
  signupTermsLinkText: {
    color: Colors.boldGreenGround,
    textDecorationLine: 'underline',
    marginHorizontal: 15,
  },
  signupHeaderTitle: {
    color: Colors.mainlyGreen,
    textAlign: 'center',
    paddingTop: 26,
    textTransform: 'capitalize',
  },
  signupBackButton: {
    paddingLeft: 41,
  },
  signupButtonText: {
    color: Colors.primaryGround900,
  },

  // Welcome Screen
  welcomeContainer: {
    paddingTop: 15,
    flex: 1,
    backgroundColor: Colors.warmNaturalType,
  },
  welcomeHeaderTitle: {
    marginTop: 16,
    color: Colors.mainlyGreen,
  },
  welcomeImgMainView: {
    marginTop: 30,
    height: 124,
    width: 116,
    borderRadius: 100,
    backgroundColor: Colors.waterGreen,
    alignSelf: 'center',
  },
  welcomeImgView: {
    height: 116,
    width: 116,
    alignSelf: 'center',
    backgroundColor: Colors.boldBlue,
    borderRadius: 100,
    justifyContent: 'center',
  },
  welcomePhotoText: {
    color: Colors.warmNaturalType,
    alignSelf: 'center',
  },
  welcomeInfoText: {
    paddingHorizontal: 26,
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 8,
    color: Colors.primaryGround900,
  },
  welcomeInfoTextOne: {
    paddingHorizontal: 26,
    textAlign: 'center',
    marginTop: 72,
    marginBottom: 8,
    color: Colors.primaryGround900,
  },
  welcomeInputApt: {
    width: '57%',
    height: 56,
  },
  welcomeInputZip: {
    height: 56,
    width: '37%',
  },
  welcomeRowView: {
    marginTop: 10,
    marginHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  welcomecSrollView: {
    paddingHorizontal: 28,
    flex: 1,
  },
  welcomeButton: {
    marginBottom: 52,
    marginTop: 100,
    backgroundColor: Colors.activeButtonColor,
  },
});
