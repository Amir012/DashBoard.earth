import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const sharedStyles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  onboardingText: {
    textAlign: 'left',
    color: Colors.warmNaturalType,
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
  getStartedButton: {
    position: 'absolute',
    width: '88%',
    bottom: 52,
    alignSelf: 'center',
    backgroundColor: Colors.activeButtonColor,
  },

  // OnboardingLaWin
  laWinBackButton: {
    paddingLeft: 26,
    marginTop: 50,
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

  // Onboarding First Screen
  onboardingFirstSignInBtn: {
    marginTop: 13,
    marginBottom: 26,
    backgroundColor: Colors.disableButton,
  },
});
