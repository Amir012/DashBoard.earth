import { StyleSheet } from 'react-native';
import Typography from 'constants/Typography';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  settingMain: {
    flex: 1,
    backgroundColor: Colors.warmNaturalType,
  },
  backButton: {
    marginTop: 12,
  },
  userSettingTitle: {
    ...Typography.HeadingMedium,
    color: Colors.mainlyGreen,
    marginTop: 18,
    marginHorizontal: 26,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  userSettingBackImg: {
    width: '100%',
    height: 1070,
    marginTop: 40,
  },
  userSettingScroll: {
    flexGrow: 1,
    marginTop: 40,
    backgroundColor: Colors.warmNaturalType,
  },
  languageBtnView: {
    marginHorizontal: 26,
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 2,
  },
  languageBtnTitle: {
    ...Typography.HeadingSmall,
    marginTop: 20,
    color: Colors.primaryGround900,
  },
  flexDirection: {
    marginTop: 30,
    width: 169,
    height: 35,
    alignItems: 'center',
    backgroundColor: Colors.lightGreen,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexDirectionOne: {
    marginTop: 20,
    width: 169,
    height: 35,
    alignItems: 'center',
    backgroundColor: Colors.lightGreen,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  languageTitle: {
    ...Typography.Label,
    textTransform: 'uppercase',
    marginLeft: 13,
    color: Colors.lowContrastGround800,
    alignSelf: 'center',
  },
  notificationBtn: {
    backgroundColor: Colors.lightGreen,
    alignSelf: 'flex-end',
    width: 169,
    height: 35,
    marginVertical: 30,
  },
  settingTermsContainer: {
    alignItems: 'center',
    marginTop: 42,
  },
  settingTermsLinkText: {
    ...Typography.hyperLinkSmall,
    color: Colors.boldBlue,
    textDecorationLine: 'underline',
  },
  notificationBtnView: {
    marginHorizontal: 26,
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 2,
  },
  popUpModal: {
    marginTop: 7,
    backgroundColor: Colors.warmNaturalType,
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  popupTitle: {
    marginLeft: 26,
    marginRight: 13,
    marginTop: 22,
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  popupBorder: {
    borderWidth: 1,
    borderColor: Colors.lightBrume,
    marginTop: 26,
  },
  popupRowView: {
    width: '100%',
    flexDirection: 'row',
    borderBottomRightRadius: 25,
  },
  popupViewOne: {
    alignSelf: 'center',
    width: '50%',
    backgroundColor: Colors.waterGreen,
    paddingVertical: 19,
  },
  popupView: {
    alignSelf: 'center',
    width: '49.5%',
    backgroundColor: Colors.lightGreen,
    paddingVertical: 19,
    borderBottomRightRadius: 25,
  },
  popupBtnText: {
    color: Colors.primaryGround900,
    ...Typography.ButtonCopy,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  popupVerticalBorder: {
    borderWidth: 1,
    borderColor: Colors.lightGround400,
  },
  settingLogoutBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginVertical: 26,
  },

  // Reset Password
  resetPasswordMain: {
    flex: 1,
    backgroundColor: Colors.warmNaturalType,
  },
  resetPasswordScroll: {
    flexGrow: 1,
    marginTop: 44,
    backgroundColor: Colors.warmNaturalType,
  },
  resetPasswordSettingBtn: {
    alignSelf: 'flex-end',
    marginHorizontal: 26,
  },
  resetPasswordTitle: {
    alignSelf: 'center',
    marginHorizontal: 26,
    marginTop: 7,
    ...Typography.HeadingMedium,
  },
  resetPasswordBackImg: {
    width: '100%',
    height: 730,
    marginTop: 42,
  },
  resetPasswordUserProfile: {
    width: 90,
    height: 90,
    position: 'absolute',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -22,
  },
  resetPasswordHeading: {
    ...Typography.HeadingSmall,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    marginTop: 80,
  },
  resetPasswordDes: {
    ...Typography.Bodyregular,
    marginTop: 20,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  input: {
    marginTop: 6,
    marginHorizontal: 26,
  },
  inputOne: {
    marginTop: 20,
    marginHorizontal: 26,
  },

  resetPasswordBtn: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
    marginBottom: 26,
  },
  resetPasswordBtnOne: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
    marginBottom: 26,
    position: 'absolute',
    bottom: 0,
    width: '88%',
  },
  loadingBtn: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
    marginVertical: 26,
  },

  // Account Details
  userDetailheading: {
    marginTop: 80,
    marginHorizontal: 26,
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  InputRowView: {
    marginHorizontal: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  welcomeInputApt: {
    width: '57%',
    height: 56,
  },
  welcomeInputZip: {
    height: 56,
    width: '37%',
  },
  detailBackImg: {
    width: '100%',
    height: 770,
    marginTop: 42,
  },
  inputTwo: {
    marginTop: 100,
    marginHorizontal: 26,
  },
});
