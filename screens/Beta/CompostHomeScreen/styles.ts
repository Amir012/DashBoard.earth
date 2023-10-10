import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  animatedView:{
    alignSelf: "center",
    elevation:14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: Platform.OS === 'ios' ?  0.3: 0.1,
    shadowRadius: Platform.OS === 'ios' ? 4 : 3,
    borderRadius:115,
  },
  back_button_touch: {
    height: 32,
    width: 32,
  },
  ImageContainer:{
    backgroundColor:Colors.white,
    height:78,
    width:78,
    justifyContent:'center',
    borderRadius:200,
    marginTop:"14%",
  },
  Image:{
    height: 44,
    width: 44,
    alignSelf: "center",
    justifyContent: "center",
  },
  title_text:{
    ...Typography.giloryExtraBold_32_line35,
    color:Colors.primaryGround900,
    textAlign:'center',
    letterSpacing:0.25,
    marginTop:20,
    width:"70%",
  },
  swap_description:{
    marginTop:12,
    color:Colors.primaryGround900,
    ...Typography.girlorymed_18_line22,
    letterSpacing:0.25,
    textAlign:'center',
    width:'85%',
  },
  compostMVPButton:{
    marginTop: 20,
    width: "50%",
    height: 40,
    backgroundColor: Colors.primaryGround900,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  getstarted_container: { width: "85%",marginTop:24 },
  button_getStaeted: {
    backgroundColor: Colors.lightGreen,
    width: "100%",
    justifyContent: "center",
    height: 48,
    borderRadius: 30,
  },
  beta_button_1:{width:'98.7%',borderRadius:30,backgroundColor:'#FFFFFFE5',height:45,alignSelf:'center',alignItems:'center',justifyContent:'center'},
  getStarted_text_button: {
    color: Colors.primaryGround900,
    ...Typography.ButtonCopy,
  },
  mainContainer:{
    flex:1,
    justifyContent: "center", 
    alignItems: "center",
    marginTop: 10,
    paddingVertical: 10, 
    marginHorizontal: 16,
    height: 230,
    backgroundColor: Colors.greyBorderColor,
    borderRadius: 16,
  },
  subcontainer:{ marginTop: "10%", flexDirection: "row", paddingLeft: 15 },
  sub_container_2:{ flex: 1, justifyContent: "center", alignItems: "center" },
  inerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
  },
  actionView:{
    width: 253, 
    height: 253, 
    justifyContent:'center',
    alignSelf:'center',
    marginVertical: 10,
    borderRadius: 150,
  },
  main_container_fork3: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  main_Container: {
    flex: 1,
    backgroundColor: Colors.swapscreen,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  buttonSocialLoginStyleSignIn: {
    alignSelf: "center",
    height: "100%",
    width: "100%",
    borderRadius: 30,
    borderWidth: 1,
    justifyContent: "center",
    borderColor: Colors.login_button_Color,
    backgroundColor: Colors.white,
  },
  buttonTextSocialApple: {
    fontSize: 18,
    fontFamily: "gilroy-bold",
    lineHeight: 18,
    marginHorizontal: 20,
    color: Colors.primaryGround900,
  },
  morePathMain: {
    flex: 1,
    backgroundColor: "white",
  },
  featured: {
    width: "100%",
    paddingVertical:20,
    paddingHorizontal:"10%",
    paddingTop: "5%",
    alignSelf:'center',
    color: Colors.primaryGround900,
    textAlign: "center",
    ...Typography.gilroy_semibold28,
  },
  gradient: {
    width: '100%',
    height: '100%',
    borderRadius: 150,
  },
  graident_text: {
    ...Typography.gilroyBold_16_line21,
    color:Colors.primaryGround900
  },
  weeklyLoggedText: {
    marginVertical: 40,
    height: 40,
    borderRadius: 200,
    backgroundColor: "#EEEFEF",
    paddingLeft:8,
    paddingRight:10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  Text: {
    ...Typography.Beta_terms_condidtion,
  },
  component_text:{
    ...Typography.Beta_terms_condidtion,
    opacity:0.6,
    color:Colors.primaryGround900
  },
  scrollView: {
    paddingHorizontal: 5,
    flexDirection: "row",
  },
  item: {
    paddingHorizontal: 10,
    marginLeft: 5,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
    color:Colors.primaryGround900,
  },
  selectedItem: {
    borderBottomColor: Colors.lightGreen, // Change this to your desired color
  },
  itemText: {
    ...Typography.Horizontal_text,
    color:Colors.primaryGround900,
  },
  mainScrollView:{ flexGrow: 1, backgroundColor: "white" },
  IconPress:{ 
    alignSelf:'center',
    position:"absolute" 
  },
  IconView:{ justifyContent: "center", alignSelf: "center" },
  addIcon:{ height: 56, width: 56, alignSelf: "center" },
  YourImpact_card_Text: {
    textAlign: "center",
    paddingHorizontal: 25,
    ...Typography.Actiontitles,
    color:Colors.primaryGround900
  },
  first_card: {
    textAlign: "center",
    paddingHorizontal: 25,
    ...Typography.giloryBold_18_line21,
    color:Colors.primaryGround900
  },
  YourImpact_card_Text_selcted: {
    textAlign: "center",
    paddingHorizontal: 30,
    ...Typography.Card_HeadingText,
    color:Colors.primaryGround900
  },
  YourImpact_card_text_2: {
    textAlign: "center",
    paddingHorizontal: 20,
    ...Typography.gilroy_medium,
    paddingTop: 10,
    color:Colors.primaryGround900
  },
  YourImpact_card_text_selected: {
    textAlign: "center",
    paddingHorizontal: 30,
    ...Typography.gilroy_medium_selected,
    paddingTop: 10,
    color:Colors.primaryGround900
  },
  NeighborHood_text: {
    textAlign: "center",
    paddingHorizontal:24,
    alignSelf:'center',
    ...Typography.gilroy_medium_line_height,
    color:Colors.primaryGround900,
    paddingTop: 7,
  },
  first_card_text_1: {
    textAlign: "center",
    paddingHorizontal:24,
    alignSelf:'center',
    ...Typography.giloryMed_16_line22,
    color:Colors.primaryGround900,
    paddingTop: 7,
  },
  underline: {
    height: 0.4,
    opacity: 0.1,
    width: "90%",
    backgroundColor: Colors.primaryGround900,
    position: "absolute",
    bottom: 0,
    zIndex: -1,
    marginHorizontal: 20,
  },
  main_image:{
    height:156,
    width:256,
  },
  main_image_2:{
    height:154,
    width:184,
  },
  button_text:{
    ...Typography.gilroy_semibold,
    color:Colors.white
  }
});
