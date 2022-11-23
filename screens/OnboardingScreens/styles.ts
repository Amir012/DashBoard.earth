import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // LA GET STARTED SCREEN
  LaGetStartedMain: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  LaGetStartedHeader: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  LaGetStartedImg: {
    height: 431,
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  LaGetStartedDes: {
    ...Typography.OnboardingType,
    marginTop: 40,
    textAlign: 'left',
    color: Colors.primaryGround900,
    textTransform: 'none',
    paddingHorizontal: 26,
  },
  LaGetStartedButton: {
    position: 'absolute',
    width: '88%',
    bottom: 123,
    alignSelf: 'center',
    backgroundColor: Colors.activeButtonColor,
  },
  LaGetStartedBtn: {
    width: '88%',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 52,
  },
  LaGetStartedSubTitle: {
    ...Typography.hyperLinkSmall,
    textDecorationLine: 'underline',
    textAlign: 'center',
    color: Colors.warmNaturalType,
  },

  // LA RESIDENT FIRST SCREEN

  LaFirstScreenScroll: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  LaFirstScreenBackImg: {
    height: '100%',
    width: '100%',
  },
  LaFirstScreenHeader: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  LaFirstScreenTitle: {
    ...Typography.OnboardingType,
    alignSelf: 'center',
    textTransform: 'none',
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
    textAlign: 'center',
    color: Colors.warmNaturalType,
  },
  LaSignupLinkText: {
    ...Typography.hyperLinkSmall,
    textDecorationLine: 'underline',
    marginTop: 4,
    marginHorizontal: 26,
    textAlign: 'center',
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

  // LA ENTER ADDRESS SCREEN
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

  // LA THANK YOU SCREEN
  LaThankyouMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaThankyouScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  LaThankyouImg: {
    width: '100%',
    height: '100%',
  },
  LaThankyouBackBtn: {
    alignSelf: 'flex-start',
    marginHorizontal: 26,
    marginTop: 52,
  },
  LaThankyouTitle: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
    color: Colors.warmNaturalType,
    marginTop: 20,
    textAlign: 'center',
  },
  LaThankyouDes: {
    ...Typography.HeadingSmall,
    marginHorizontal: 100,
    color: Colors.warmNaturalType,
    marginTop: 13,
    textAlign: 'center',
  },
  LaThankyouDetail: {
    ...Typography.HeadingSmall,
    marginHorizontal: 26,
    marginTop: 80,
    color: Colors.primaryGround900,
    textAlign: 'center',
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
    height: '100%',
    width: '100%',
    position: 'absolute'
  },
  LaCityScroll: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  LaCityBackButton: {
    marginHorizontal: 26,
    alignSelf: 'flex-start'
  },
  LaCityHeader: {
    ...Typography.Headinglarge,
    marginHorizontal: 26,
    marginTop: 26,
    textAlign: 'center',
    color: Colors.mainlyGreen,
  },
  LaCityDes: {
    ...Typography.Bodybold,
    marginHorizontal: 26,
    marginTop: 20,
    textAlign: 'center',
    color: Colors.primaryGround900,
  },
  LaCityInput: {
    marginHorizontal: 23,
  },
  LaCityBtn: {
    marginVertical: 26,
    width: '88%',
    alignSelf: 'center',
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
    marginTop: 65
  },
  updateBottomContent: {
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 25,
    marginBottom: 58,
  },
  updateOnboardingText: {
    ...Typography.SubHeader1,
    textAlign: 'center',
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textTransform: 'none',
  },
  reloadButton: {
    width: '88%',
    alignSelf: 'center',
    backgroundColor: Colors.activeButtonColor,
    position: 'absolute',
    bottom: 52
  }
});


export const locationStyle = ({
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
    marginTop: 40,
    width: '88%',
    borderRadius: 2,
    alignSelf: 'center',
  },
  textInput: {
    height: 56,
    borderWidth: 1,
    justifyContent: 'center',
    paddingLeft: 16,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.iconGray,
  },
})