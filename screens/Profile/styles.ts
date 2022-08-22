import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  settingContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  settingInner: {
    flex: 1,
    paddingTop: 25,
    justifyContent: 'space-between',
  },
  settingHeaderTitle: {
    marginTop: 26,
    color: Colors.primaryGround900,
    paddingLeft: 26,
  },
  settingBackButton: {
    paddingLeft: 26,
    marginTop: 26,
  },
  settingInput: {
    color: Colors.black,
  },
  settingCredentialContainer: {
    paddingTop: 25,
    paddingHorizontal: 12,
  },
  settingTermsContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  settingTermsLinkText: {
    fontSize: 13,
    lineHeight: 20,
    color: Colors.boldBlue,
    textDecorationLine: 'underline',
  },
  settingBottom: {
    paddingHorizontal: 25,
    marginBottom: 14,
  },

  // Form Download Screen
  formMainView: {
    flex: 1,
    backgroundColor: Colors.warmNaturalType,
  },
  formContainer: {
    marginTop: 35,
    flexGrow: 1,
    backgroundColor: Colors.warmNaturalType,
  },
  formUserName: {
    ...Typography.HeadingMedium,
    color: Colors.mainlyGreen,
    marginTop: 14,
    marginHorizontal: 26,
    alignSelf: 'center',
  },
  formBackImg: {
    marginTop: 36,
    width: '100%',
    height: 730,
  },
  formUserProfile: {
    width: 90,
    height: 90,
    position: 'absolute',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -25,
  },
  formHeader: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },
  formInner: {
    flex: 1,
  },
  formTitle: {
    color: Colors.primaryGround900,
  },
  formButtonHeight: {
    ...Typography.ButtonCopy,
    backgroundColor: Colors.activeButtonColor,
    height: 36,
    width: 169,
    marginTop: 20,
  },
  formBorder: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: Colors.stepCheckboxInactiveBorder,
  },
  formButton: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 22,
    marginBottom: 80,
  },
});
