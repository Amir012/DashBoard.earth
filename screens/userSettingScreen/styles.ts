import { Platform, StyleSheet } from "react-native";
import Typography from "constants/Typography";
import Colors from "constants/Colors";

export const styles = StyleSheet.create({
  settingMain: {
    flex: 1,
    backgroundColor: "#FFF",
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  header_view: {
    marginHorizontal: "7%",
    marginTop: "13%",
    marginBottom: "7%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  youScreenUserName: {
    alignSelf: 'center',
    marginHorizontal: 26,
    marginTop: 22,
    marginBottom: 30,
    ...Typography.HeadingMedium,
  },
  youScreenUserProfile: {
    width: 90,
    height: 90,
    position: 'absolute',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -22,
    borderWidth: 3,
    borderColor: Colors.boldBlue,
  },
  youScreenNameView: {
    width: 90,
    height: 90,
    position: 'absolute',
    justifyContent: 'center',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -22,
    borderWidth: 3,
    borderColor: Colors.boldBlue,
    backgroundColor: Colors.contrastBlueNotForGround,
  },
  nameTitle: {
    ...Typography.HeadingMedium,
    color: Colors.black,
    alignSelf: 'center',
  },
  plusButton: {
    height: 30,
    width: 30,
    position: 'absolute',
    right: -6,
    bottom: 26,
  },
  back_button_container: { position: "absolute", start: 0 },
  back_button_view: {
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  input_field: {
    height: 45,
    borderRadius: 5,
    borderColor: "#000000",
    borderWidth: 1,
    marginHorizontal: 32,
  },
  gradient: {
    borderRadius: 13,
    flexDirection: "row",
    height: 55,
    alignItems: "center",
    width: "100%",
  },
  gradient_view: {
    flexDirection: "row",
    alignSelf: "center",
    alignContent: "center",
    justifyContent: "center",
    marginLeft: "0.3%",
    width: "99.3%",
    height: 43,
    alignItems: "center",
    borderRadius: 13,
  },
  scroll_view: {
    backgroundColor: "#253837",
    height: 0.8,
    width: "90%",
    alignSelf: "center",
  },
  empty_view: {
    height: "90%",
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    height: 10,
    paddingStart: 25,
    width: 16,
    justifyContent: "center",
    marginLeft: 2,
    alignItems: "center",
  },
  backButtonlogo: {
    fontSize: 25,
  },
  back_logo: {
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  progress_bar: { width: 186, height: 8 },
  userSettingTitle: {
    ...Typography.gilroysemi_24_line28,
    color: Colors.mainlyGreen,
    marginTop: 28,
    textAlign: "center",
    textTransform: "capitalize",
  },
  userSettingBackImg: {
    width: "100%",
    height: "100%",
    marginTop: 40,
  },
  userSettingScroll: {
    flexGrow: 1,
    marginTop: 40,
    backgroundColor: "#FFFFFF",
  },
  settingTermsContainer: {
    alignItems: "center",
    marginTop: 42,
  },
  settingTermsLinkText: {
    ...Typography.hyperLinkSmall,
    color: Colors.boldBlue,
    textDecorationLine: "underline",
  },
  settingLogoutBtn: {
    marginHorizontal: 26,
    backgroundColor: "#253837",
    marginVertical: 26,
  },

  // Reset Password
  resetPasswordMain: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  resetPasswordScroll: {
    flexGrow: 1,
  },
  resetPasswordSettingBtn: {
    alignSelf: "flex-end",
    marginHorizontal: 26,
  },
  resetPasswordTitle: {
    alignSelf: "center",
    marginHorizontal: 26,
    marginTop: 7,
    ...Typography.HeadingMedium,
  },
  resetPasswordBackImg: {
    width: "100%",
    height: 730,
    marginTop: 42,
  },
  resetPasswordUserProfile: {
    width: 90,
    height: 90,
    position: "absolute",
    borderRadius: 100,
    alignSelf: "center",
    marginTop: -22,
  },
  resetPasswordHeading: {
    marginTop: 15,
    fontFamily: "gilroy-semibold",
    color: "#253837",
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 29,
  },
  resetPasswordDes: {
    marginTop: 5,
    color: "#253837",
    textAlign: "center",
    fontFamily: "gilroy-semibold",
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 20,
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
    backgroundColor: Colors.primaryGround900,
    marginHorizontal: 26,
    marginVertical: 26,
  },
  resetPasswordBtnOne: {
    backgroundColor: Colors.primaryGround900,
    marginHorizontal: 28,
    marginBottom: 26,
    width: "88%",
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
    flexDirection: "row",
    justifyContent: "space-between",
  },
  welcomeInputApt: {
    ...Typography.Bodyregular,
    width: "57%",
    height: 56,
  },
  welcomeInputZip: {
    ...Typography.Bodyregular,
    height: 56,
    width: "37%",
  },
  detailBackImg: {
    width: "100%",
    height: 770,
    marginTop: 42,
  },
  inputTwo: {
    marginTop: 100,
    marginHorizontal: 26,
  },
  zipErrorText: {
    ...Typography.memberText,
    color: Colors.error,
    marginTop: 5,
    marginHorizontal: 26,
  },
  logout_text:{
    ...Typography.gilroyhavey_15_line16,
    color:Colors.fff_white,
  },
  deleteOpacity: {
    alignSelf: "center",
  },
  deleteText: {
    ...Typography.gilroyhavey_15_line16,
    marginBottom: 30,
    textDecorationLine: "underline",
    color: Colors.primaryGround900,
  },
  userNeightborhood: {
    width: "100%",
    color: "#253837",
    marginBottom: 10,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 28
  },
  userNeightborhood_text: {
    width: "100%",
    ...Typography.gilroy_medium2,
    color: Colors.mainlyGreen,
    paddingHorizontal: "8%",
    alignSelf: "center",
  },
  container: {
    flex: 1,
    marginTop: 20,
  },
  searchInput: {
    height: 40,
    width: "80%",
    ...Typography.gilroy_semibold,
    paddingHorizontal: 8,
  },
  neighborhood_scroll: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.5,
  },
  emptyComponent: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "red",
  },
  listItem: {
    fontSize: 16,
    fontFamily: "gilroy-semibold",
    alignSelf: "center",
    color: "#000",
    fontWeight: '400',
    lineHeight: 22,
  },
  Selector_button: {
    color: Colors.black,
    width: "85%",
    marginHorizontal: 26,
    backgroundColor: Colors.primaryGround900,
    marginVertical: 26,
  },
  buttonView: {
    width: "100%",
    backgroundColor: "#FFF",
  },
  emptyText: {
    ...Typography.OnboardingBranding,
    width: "60%",
    color: "#00000099",
  },
});

export const locationStyle = {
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
    marginTop: 10,
    width: "87%",
    alignSelf: "center",
    borderRadius: 2,
  },
  textInput: {
    height: 56,
    borderWidth: 1,
    justifyContent: "center",
    paddingLeft: 16,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.iconGray,
  },
};
