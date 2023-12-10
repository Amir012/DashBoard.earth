import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { color } from "native-base/lib/typescript/theme/styled-system";
// import typography from "native-base/lib/typescript/theme/base/typography";
import { Dimensions, Platform, StyleSheet } from "react-native";
let deviceWidth = Dimensions.get("window").width;
export const styles = StyleSheet.create({
  emptyListView: {
    marginTop: 30,
    backgroundColor: Colors.accentCoral,
    width: deviceWidth / 1.08,
    borderRadius: 20,
    padding: 35,
    alignSelf: "center",
  },
  gradient: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
    alignContent:'center',
    alignItems: "center",
    paddingVertical:15,
    borderBottomRightRadius:10,
    borderBottomLeftRadius:10
  },
  gradientforpathcard: {
    position: 'absolute',
    width: '100%',
    // bottom: 0,
    height:106,
    alignContent:'center',
    alignItems: "center",
    paddingVertical:15,
    borderTopLeftRadius:11,
    borderTopRightRadius:11
  },
  explore_image_text:{
    paddingHorizontal:20,
    color:Colors.fff_white,
    textDecorationLine:'underline',
    ...Typography.giloryBold_18_line17,
  },
  track_container_2:{
     paddingBottom: 14,
     paddingHorizontal:0
  },
  explore_image:{ width: "100%", height: 205, borderRadius: 10 },
  heading_text:{
    paddingVertical:7,
    paddingHorizontal:20,
    ...Typography.giloryExtraBold_24_line17,
    color:Colors.primaryGround900
  },
  Track_Container:{
    paddingBottom: 24,
    paddingLeft:20,
  },
  Learn_more:{position:"absolute",width:'100%',top:'84%'},
  InerContainerActionFirst: {
    display: "flex",
    flexDirection: "column",
    marginTop: 24,
    paddingLeft: 24,
  },
  Sction: {
    display: "flex",
    justifyContent: "space-between",
    paddingLeft: 20,
  },
  emptylisttext: {
    ...Typography.BodyregularEmptyState,
    color: Colors.text,
  },

  animatedImage: {
    width: 64,
    height: 64,
    borderRadius: 100,
    alignSelf: "flex-start",
    resizeMode: "cover",
  },
  indicatorView: {
    marginHorizontal: 26,
    marginTop: 25,
    justifyContent: "center",
  },
  backButton: {
    marginLeft: 10,
    width: 44,
    justifyContent:'center',
    alignItems:'center',
    height:44,
  },
  actions: {
    paddingBottom: 8,
    ...Typography.HomeScreen_heading,
    color: Colors.BottomGreen,
  },
  actions_title: {
    paddingTop:10,
    paddingBottom: 8,
    ...Typography.giloryExtraBold_24_line17,
    color: Colors.primaryGround900,
  },
  action_description:{
    ...Typography.gilorymedium_16_line_20,
    paddingRight:8,
  },
  seeall: {
    color: Colors.BottomGreen,
    paddingRight: 16,
    fontSize: 12,
    fontWeight: "800",
    paddingTop: 6,
  },
  details: {
    height: 40,
    width: 273,
    left: 24,
    fontWeight: "400",
  },

  morePathMain: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  morePathScroll: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  morePathRowView: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginHorizontal: 26,
    marginVertical: 24,
  },
  morePathHeadingText: {
    ...Typography.ButtonCopy,
    color: Colors.boldBlue,
    textTransform: "uppercase",
    paddingRight: 2,
  },
  //changed
  morePathMainContainer: {
    alignSelf:'center',
    width: '85%',
    borderRadius:11,
    backgroundColor:Colors.partner_tab_color_white,
    marginTop: 21,
  },
  morePathMainContainer_2: {
    alignSelf:'center',
    width: 311,
    borderRadius:11,
    height:340,
    backgroundColor:Colors.partner_tab_color_white,
    marginTop: 12,
    marginRight:16,
  },
  morePathSubContainer: {
    backgroundColor: Colors.partner_tab_color_white,
    borderRadius: 15,
    width: "100%",
    alignSelf: "center",
    marginTop: 1,
  },
  morePathImage: {
    width: "100%",
    height: 106,
    borderTopLeftRadius:11,
    borderTopRightRadius: 11,
  },
  morePathTitle: {
    marginHorizontal: 24,
    marginTop: 13,
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  actionCardSubTitleText: {
    ...Typography.Label,
    textTransform: "uppercase",
    color: Colors.techNotes,
    marginTop: 3,
    paddingHorizontal: 26,
  },
  morePathDescription: {
    ...Typography.Gilorymed_16_line17,
    marginHorizontal: 24,
    color: Colors.primaryGround900,
    marginTop: 10,
    marginBottom: 15,
  },
  morePathBtn: {
    backgroundColor: Colors.partner_tab_color_white,
    marginBottom:16,
    borderWidth:1,
    borderColor:Colors.primaryGround900,
    justifyContent:'center',
    height: 40,
    marginHorizontal:24,
    alignSelf: "center",
  },
  morePathNewView: {
    backgroundColor: Colors.lightYellow,
    alignSelf: "flex-start",
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    position: "absolute",
    top: 0,
    left: 0,
  },
  morePathNewtext: {
    ...Typography.ButtonCopy,
    color: Colors.accentGray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    textTransform: "uppercase",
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
});

// morePathSubContainer: {
//   height:320,
//   width:311,
//   backgroundColor: 'transparent',
//   borderRadius:90,
// },
