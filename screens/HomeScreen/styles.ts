import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Dimensions, StyleSheet } from "react-native";
let deviceWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  inerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
  },
  ActionShadowBoxLoading:{
    marginBottom: 30,
    paddingHorizontal: 20,
    flexDirection: "row",
  },
  impactDate: {
    color: Colors.boldBlue,
    position: "absolute",
    textAlign: "center",
    marginTop: 15,
    left: 4,
    width: 70,
  },
  loaderContainer: {
    height: 260,
    width: 260,
    alignSelf: "center",
    justifyContent: "center",
  },
  congratsBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginTop: 25,
    marginHorizontal: 29,
    height: 29,
    width: "60%",
    borderRadius: 30,
    alignSelf: "center",
  },
  programActionTop: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingLeft: 24,
    paddingRight: 10,
    marginBottom: 5,
    paddingTop: 2,
  },
  programActionButtonText: {
    textAlign: "center",
    textTransform: "uppercase",
    marginRight:10,
    letterSpacing:2,
  },
  updateStatusUI: {
    justifyContent: "center",
    paddingVertical:6,
    paddingHorizontal:12,
    borderRadius:10,
    flexDirection: "row",
    alignItems: "center",
  },
  actionList: {
    paddingHorizontal: 12,
    justifyContent:'center',
  },
  Card_container: {
    marginHorizontal: 10,
  },
  UpdateUIMobileAction: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 100,
  },
  HomeContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 25,
    // alignItems: "center",
    marginBottom: 10,
  },
  inerContainer1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
  },

  featured: {
    width: "90%",
    paddingTop: "5%",
    color: Colors.BottomGreen,
    ...Typography.HomeScreen_location_heading,
  },
  seeall: {
    color: Colors.BottomGreen,
    paddingTop: 5,
    letterSpacing: 1.68,
    ...Typography.HomeScreen_seeall,
    fontWeight: "800",
  },
  mainView: {
    width: "100%",
  },
  // More Path Tab
  morePathMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  morePathMainContainer: {
    width: 273,
    height: 261,
    backgroundColor: Colors.partner_tab_color_white,
    borderRadius: 10,
    marginBottom: 7,
  },
  morePathImage: {
    width: "100%",
    height: 123,
    marginBottom: 12,
  },
  morePathTitle: {
    ...Typography.HeadingSmall,
    paddingLeft:18,
    paddingRight:25,
    color: Colors.primaryGround900,
    marginBottom: 5,
    textTransform: "none",
  },
  cardSubtitle:{
    ...Typography.gilroy_semibold,
    marginTop: 6,
    paddingLeft: 18,
    paddingRight: 25,
    color: Colors.primaryGround900,
  },
  morePathDescription: {
    width: 230,
    height: 100,
    marginHorizontal: 26,
    color: Colors.warmNaturalType,
    paddingVertical: 8,
    ...Typography.Tree_Plant_Paragraph,
  },

  Impact: {
    width: "85%",
    paddingTop: 25,
    paddingBottom: 5,
    marginLeft: 25,
    color: Colors.BottomGreen,
    ...Typography.HomeScreen_location_heading,
  },
  image2: {
    paddingRight: 23,
    paddingLeft: 23,
    alignSelf: "center",
    justifyContent: "center",
    marginTop: 10,
    height: 180,
    width: 344,
    borderRadius: 20,
  },
  explore: {
    paddingLeft: 20,
    letterSpacing: 0.02,
    textAlign: "left",
    color: Colors.BottomGreen,
    ...Typography.HomeScreen_heading,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },

  cateview: {
    display: "flex",
    flexDirection: "row",
  },
  platormStyle: {
    paddingRight: 6,
    marginBottom: 8,
  },  
  tags: {
    ...Typography.Gilorymed_16_line17,
    borderWidth: 1.5,
    borderColor: Colors.boldGreenGround,
    alignSelf: "center",
    color: Colors.black,
    borderRadius: 15,
    paddingTop: 6,
    paddingBottom: 6,
    paddingHorizontal: 6,
  },
  selectedtags: {
    ...Typography.Gilorymed_16_line17,
    backgroundColor: Colors.boldGreenGround,
    borderWidth: 1.5,
    color:Colors.white,
    borderColor:'transparent',
    borderRadius: 15,
    paddingTop: 6,
    paddingBottom: 6,
    paddingHorizontal: 6,
    overflow: "hidden",
  },
  socialImg: {
    height: 235,
    width: "100%",
    backgroundColor:'white',
    borderRadius: 20,
    resizeMode: "stretch",
  },
  // testing'
  heading: {
    fontSize: 18,
    fontWeight: '600',  
    marginBottom: 13,
  },
  ImpactCardView:{marginHorizontal:20,height:235,width:"90%",},
  loaderPosition:{ flex:1,justifyContent:'center',alignSelf:'center' },
  card: {
    borderRadius: 20,
    width: '100%',
  },
  shadowProp: {
    shadowColor: 'black',
    shadowOffset: {width: 5, height: 14},
    shadowOpacity: 0.5,
    shadowRadius: 3,
  },
  activeDotStyle:{
    marginTop: -50,
    backgroundColor: Colors.accentCoral,
    height: 10,
    width: 10,
    borderRadius: 20,
  },
  elevation: {
    marginHorizontal: 25,
    borderRadius: 15,
    alignItems:'center',
  },
  /////
  backButton: {
    marginTop: 29,
    paddingLeft: 20,
  },
  emptyListContainer:{
    marginLeft: 5,
    justifyContent:'center'
  },
  emptyListViewHome: {
    marginTop: 30,
    backgroundColor: Colors.secondrySkyGround,
    width: deviceWidth / 1.1,
    height: 206,
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    padding: 25,
    justifyContent: "center",
    alignSelf: "center",
  },
  emptylisttextHome: {
    ...Typography.BodyregularEmptyState,
    color: Colors.primaryGround900,
    fontStyle: "normal",
  },
  ActionExplorebtn: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },
  emptyListView: {
    marginTop: 30,
    backgroundColor: Colors.boldBlue,
    width: deviceWidth / 1.1,
    height: 155,
    borderRadius: 20,
    padding: 25,
    justifyContent: "center",
    alignSelf: "center",
  },
  emptylisttext: {
    ...Typography.BodyregularEmptyState,
    color: Colors.text,
  },
  modalContainer: {
    marginHorizontal: 26,
    backgroundColor: Colors.warmNeutralGround,
    borderTopLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  modalTitle: {
    paddingLeft: 26,
    paddingRight: 6,
    paddingTop: 26,
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  modalBtn: {
    marginHorizontal: 13,
    backgroundColor: Colors.lightGreen,
    marginTop: 15,
    marginBottom: 30,
  },
  emptyText: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: "center",
    paddingHorizontal: 26,
    marginTop: 29,
  },
  emptyTextOne: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: "center",
    paddingHorizontal: 26,
    marginTop: 9,
  },
  emptyPathView: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  emptyImage: {
    width: "100%",
    height: 358,
  },
  Compost_card_container:{
    marginHorizontal:16,
    paddingVertical:15,
    borderWidth:1,
    borderRadius:16,
    marginBottom:40,
    borderColor:Colors.primaryGround900,
    alignItems:"center"
  },
  compost_gif:{
    height:126,
    width:122
  },
  compost_heading:{
    marginHorizontal: 65,
    paddingTop:20,
    paddingBottom:5,
    ...Typography.gilory28line23,
    textAlign:"center",
    color:Colors.compost_green,
  },
  compost_heading_2:{
    width:"82%",
    ...Typography.LatoReg_18_line22,
    textAlign:"center",
    color:Colors.black,
  },
  compost_heading_3:{
    width:"80%",
    paddingVertical:10,
    ...Typography.giloryExtraBold_16_line23,
    textAlign:"center",
    color:Colors.primaryGround900
  },
  compost_button:{
    width:249,
    height:40,
    borderWidth:1,
    marginTop:2,
    borderColor:Colors.primaryGround900,
    borderRadius:100,
    alignItems:'center',
    justifyContent:'center'
  },
  compost_text:{
    ...Typography.giloryExtraBold_16_line18,
    color:Colors.primaryGround900,
  }
});
export const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.HeadingSmall,
    color: Colors.white,
    paddingHorizontal: 20,
  },
  heading1: {
    ...Typography.Actiontitles,
    color: Colors.white,
    paddingHorizontal: 20,
  },
  checkbox: {
    paddingBottom: 20,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    paddingHorizontal: 20,
    color: Colors.white,
  },
  paragraph: {
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 15,
    paddingHorizontal: 25,
    color: Colors.warmNeutralGround,
  },
});
