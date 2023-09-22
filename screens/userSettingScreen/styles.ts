import { Platform, StyleSheet } from 'react-native';
import Typography from 'constants/Typography';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  settingMain: {
    flex: 1,
    backgroundColor: Colors.warmNaturalType,
    paddingTop: Platform.OS === 'ios' ? "5%" : "3%",
  },
  header_view:{
    marginHorizontal: "7%",
    marginTop: "13%",
    marginBottom:"7%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  back_button_container:{position:'absolute',start:0},
  back_button_view:{height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",},
    input_field:{
      paddingHorizontal: 30,
      width: "100%",
      height: 55,
      borderRadius: 13,
    },
    gradient:{
      borderRadius: 13,
      flexDirection: "row",
      height: 55,
      alignItems: "center",
      width: "100%",
    },
    gradient_view:{
      flexDirection: "row",
      alignSelf: "center",
      alignContent: "center",
      justifyContent: "center",
      marginLeft: "0.3%",
      width: "99.3%",
      height: 53,
      alignItems: "center",
      borderRadius: 13,
      backgroundColor: "#FFFFFF",
    },
    scroll_view:{backgroundColor:"#253837", height: 0.8,width:"90%",alignSelf:'center' },
    empty_view:{
      height: "90%",
      justifyContent: "center",
      alignItems: "center",
    },
  backButton: {
    height:10,
    paddingStart: 25,
    width:16,
    justifyContent:'center',
    marginLeft:2,
    alignItems:'center',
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
  progress_bar:{width:186,height:8},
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
    height: "100%",
    marginTop: 40,
  },
  userSettingScroll: {
    flexGrow: 1,
    marginTop: 40,
    backgroundColor: Colors.warmNaturalType,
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
    marginVertical: 26,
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
    ...Typography.Bodyregular,
    width: '57%',
    height: 56,
  },
  welcomeInputZip: {
    ...Typography.Bodyregular,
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
  zipErrorText: {
    ...Typography.memberText,
    color: Colors.error,
    marginTop: 5,
    marginHorizontal: 26,
  },
  deleteOpacity:{
    alignSelf:'center',
  },
  deleteText:{
    ...Typography.ButtonCopy,
    marginBottom:30,
    textDecorationLine:'underline',
    color:Colors.primaryGround900
  },
  userNeightborhood: {
    width:"100%",
    ...Typography.Neighborhood_heading,
    color: Colors.mainlyGreen,
    paddingHorizontal: "7%",
    marginBottom:10,
    alignSelf:'center',
  },
  userNeightborhood_text: {
    width:'100%',
    ...Typography.gilroy_medium2,
    color: Colors.mainlyGreen,
    paddingHorizontal: "8%",
    alignSelf:'center',
  },
  container: {
    flex: 1,
    marginTop:20
  },
  searchInput: {
    height: 40,
    width:'80%',
    ...Typography.gilroy_semibold,
    paddingHorizontal: 8,
  },
  neighborhood_scroll: {
    width: "93%",
    alignSelf:'center',
    backgroundColor: Colors.warmNaturalType,
  },
  emptyComponent:{
    flex:1,
    justifyContent:'center',
    backgroundColor:'red'
  },
  listItem: {
    ...Typography.gilroy_medium,
    alignSelf:'center',
  },
  Selector_button: {
    color:Colors.black,
    width:"85%",
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginVertical: 26,
  },
  buttonView:{
    width:"100%",
    backgroundColor:'#FAF6EA',
    position:'absolute',
    bottom:'0%'
  },
  emptyText:{
    ...Typography.OnboardingBranding,
    width:"60%",
    color:'#00000099'
  }
});

export const locationStyle = {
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
    marginTop: 10,
    width: '87%',
    alignSelf: 'center',
    borderRadius: 2,
  },
  textInput: {
    height: 56,
    borderWidth: 1,
    justifyContent: 'center',
    paddingLeft: 16,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.iconGray,
  },
}