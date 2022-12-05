import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const sharedStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.boldGreenGround,
    paddingHorizontal: 26,
  },
  onboaringFirstContainer: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
    paddingHorizontal: 26,
  },
  container2: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
    paddingHorizontal: 26,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imgView: {
    height: undefined,
    aspectRatio: 1.18,
    width: '100%',
    marginTop: 52,
  },
  imgViewOne: {
    height: 312,
    width: '100%',
    marginTop: 25,
  },
  centerAlign: {
    marginTop: 42,
    alignSelf: 'center',
  },
  bottomContent: {
    width: '100%',
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 14,
    marginTop: 25,
    marginBottom: 52,
    color: Colors.onboardingTitle,
  },
  onboardingHeaderLanguage: {
    fontSize: 18,
    color: Colors.onboardingTitle,
  },
  onboardingHeaderTitle: {
    color: Colors.primaryGround900,
  },
  onboardingFirstScreen: {
    color: Colors.white,
  },
  onboardingText: {
    textAlign: 'left',
    color: Colors.warmNaturalType,
    textTransform: 'none',
  },
  textMarginOnboardingStated: {
    marginTop: 40,
    marginHorizontal: 10,
  },
  textMargin: {
    marginTop: 35,
    marginHorizontal: 10,
  },
  onboardingFinalStepTitle: {
    textAlign: 'left',
    fontSize: 30,
    lineHeight: 35,
    color: Colors.black,
    textTransform: 'none',
  },
  btnLabel: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },
  btn: {
    marginTop: 13,
    backgroundColor: Colors.activeButtonColor,
  },
  signInText: {
    marginVertical: 13,
    color: Colors.warmNaturalType,
    textDecorationLine: 'underline',
    textTransform: 'capitalize',
  },
  getStartedContainer: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  getStartedOnboardingText: {
    textAlign: 'left',
    color: Colors.primaryGround900,
    textTransform: 'none',
    paddingHorizontal: 36,
  },
  getStartedBackImg: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  getStartedButton: {
    position: 'absolute',
    width: '88%',
    bottom: 52,
    alignSelf: 'center',
    backgroundColor: Colors.activeButtonColor,
  },

  // OnboardingLaWin
  laWinContainer: {
    backgroundColor: Colors.warmNeutralGround,
    flexGrow: 1,
  },
  laWinImageRight: {
    marginTop: 110,
    top: 0,
    right: 0,
    marginRight: -145,
    position: 'absolute',
    resizeMode: 'cover',
  },
  laWinImageLeft: {
    marginTop: 110,
    bottom: 0,
    left: 10,
    position: 'absolute',
    resizeMode: 'cover',
  },
  laWinBackButton: {
    paddingLeft: 26,
    marginTop: 50,
  },
  laWinBackImg: {
    width: 135,
    height: 135,
    alignSelf: 'center',
    marginTop: 32,
    justifyContent: 'center',
  },
  laWinWinText: {
    ...Typography.CongratsHeader,
    alignSelf: 'center',
    textAlign: 'center',
    width: 90,
    color: Colors.warmNaturalType,
  },
  laWinDesText: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    paddingHorizontal: 26,
    marginTop: 26,
  },
  laWinGaintText: {
    ...Typography.XLImpactNumber,
    color: Colors.boldBlue,
    alignSelf: 'center',
    marginTop: 44,
  },
  laWinSubTitleText: {
    ...Typography.Label,
    color: Colors.primaryGround900,
    width: 210,
    alignSelf: 'center',
  },
  laWinRowView: {
    marginTop: 51,
    marginHorizontal: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  laWinNumericText: {
    ...Typography.LargeImpactNumber,
    color: Colors.brown,
    alignSelf: 'center',
  },
  laWinNumericTextOne: {
    ...Typography.LargeImpactNumber,
    color: Colors.accentYellow,
    alignSelf: 'center',
  },
  laWinDetailText: {
    ...Typography.Label,
    color: Colors.primaryGround900,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  laWinButton: {
    marginHorizontal: 26,
    marginTop: 115,
    marginBottom: 52,
    backgroundColor: Colors.activeButtonColor,
  },

  // OnboardingLetsGo
  letsGoContainer: {
    backgroundColor: Colors.boldBlue,
    justifyContent: 'space-between',
    flexGrow: 1,
  },
  letsGoBackImg: {
    width: '100%',
    height: undefined,
    aspectRatio: 0.70,
    marginTop: 40,
    justifyContent: 'flex-end',
  },
  letsGoDesText: {
    ...Typography.OnboardingType,
    color: Colors.warmNaturalType,
    paddingHorizontal: 26,
    marginTop: 10,
  },
  letsGoButton: {
    marginHorizontal: 26,
    marginBottom: 52,
    backgroundColor: Colors.activeButtonColor,
  },

  // Onboarding Goal Screen
  goalHeaderTitle: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    marginTop: 62,
    paddingHorizontal: 26,
  },
  goalSubTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginTop: 18,
    paddingHorizontal: 26,
  },
  goalImageRight: {
    marginTop: 110,
    top: 0,
    right: 0,
    marginRight: -145,
    position: 'absolute',
    resizeMode: 'cover',
  },
  goalImageLeft: {
    marginTop: 110,
    bottom: 0,
    left: 10,
    position: 'absolute',
    resizeMode: 'cover',
  },
  goalCard: {
    paddingHorizontal: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  goalInfoContainer: {
    flex: 1,
    marginLeft: 13,
  },
  goalIcon: {
    width: 55,
    height: 55,
  },
  goalTitleText: {
    color: Colors.boldBlue,
  },
  goalDesText: {
    color: Colors.mainlyGreen,
    marginTop: 4,
    marginRight: 40,
  },
  goalButton: {
    marginHorizontal: 26,
    marginBottom: 52,
    backgroundColor: Colors.activeButtonColor,
  },

  // Onboarding First Screen
  onboaringFirstTitle: {
    color: Colors.primaryGround900,
    ...Typography.HeadingSmall,
  },
  onboardingFirstDes: {
    ...Typography.OnboardingType,
    textAlign: 'left',
    color: Colors.primaryGround900,
    textTransform: 'none',
  },
  onboardingFirstBottomContent: {
    width: '100%',
    alignItems: 'center',
    marginTop: 27,
    marginBottom: 52,
  },
  onboardingFirstSignInBtn: {
    marginTop: 13,
    marginBottom: 26,
    backgroundColor: Colors.disableButton,
  },
});
