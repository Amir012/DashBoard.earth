import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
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
  LaSignupMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaSignupScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaSignupBackButton: {
    marginTop: 52,
    marginHorizontal: 26,
    alignSelf: 'flex-start',
  },
  LaSignupTitle: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
    marginTop: 26,
    textAlign: 'center',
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
    ...Typography.hyperLinkSmall,
    marginTop: 20,
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.primaryGround900,
  },
  LaSignupLinkText: {
    ...Typography.hyperLinkSmall,
    textDecorationLine: 'underline',
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.primaryGround900,
  },
  LaSignupButton: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 97,
  },
  LaSignupButtonText: {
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
    alignSelf: 'flex-start',
  },
  LaAddressTitle: {
    ...Typography.Headinglarge,
    textAlign: 'center',
    marginTop: 26,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  LaAddressDes: {
    ...Typography.hyperLinkSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 16,
    textAlign: 'center',
  },
  LaAddressRowView: {
    marginTop: 12,
    marginHorizontal: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  LaAddressInputApt: {
    ...Typography.Bodyregular,
    width: '57%',
    height: 56,
  },
  LaAddressInputZip: {
    ...Typography.Bodyregular,
    height: 56,
    width: '37%',
  },
  LaAddressSubTitle: {
    ...Typography.Bodyregular,
    marginHorizontal: 26,
    marginTop: 40,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  LaAddressImg: {
    width: 308,
    position: 'absolute',
    height: 380,
    alignSelf: 'flex-end',
    bottom: 0,
  },
  LaAddressBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    position: 'absolute',
    bottom: 52,
    width: '88%',
  },
});
