import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  SignIncontainer: {
    paddingTop: 15,
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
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
  button: {
    marginTop: 26,
    marginHorizontal: 15,
    backgroundColor: Colors.activeButtonColor,
  },
  buttonText: {
    ...Typography.ButtonCopy,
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
    // height: Dimensions.get('screen').height,
    // flexGrow: 1,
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
    ...Typography.formLinks,
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.primaryGround900,
  },
  LaSignupLinkText: {
    ...Typography.formLinks,
    textDecorationLine: 'underline',
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.primaryGround900,
  },
  LaSignupButton: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    width: '88%',
    // marginTop: 90
    position: 'absolute',
    bottom: 60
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
    marginTop: 92,
    marginHorizontal: 23,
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
  zipErrorText: {
    ...Typography.memberText,
    color: Colors.error,
    marginTop: 5,
    marginHorizontal: 26
  },
  LaAddressImg: {
    width: 370,
    // height: 380,
    alignSelf: 'flex-end',
    marginTop: 80,
  },
  LaAddressBtn: {
    backgroundColor: Colors.lightGreen,
    top: 550,
    width: '88%',
    alignSelf: 'center',
    position: 'absolute',
  },
});

export const locationStyle = StyleSheet.create({
  description: {
    fontSize: 15,
    fontFamily: 'Lato_400Regular',
    lineHeight: 17,
    color: Colors.primaryGround900,
  },
  separator: {
    backgroundColor: Colors.iconGray,
  },
  container: {
    marginTop: 30,
    width: '88%',
    position: 'absolute',
    alignSelf: 'center',
    borderRadius: 2,
    marginBottom: 50,
  },
  listView: {
    height: 150,
  },
  textInput: {
    height: 56,
    borderWidth: 1,
    justifyContent: 'center',
    paddingLeft: 16,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.iconGray,
  },
});
