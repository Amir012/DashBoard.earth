import { Platform, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  BackButton_Container: { 
    justifyContent:'center',
    marginLeft: 20,
    height:25,width:25,
    backgroundColor:Colors.white,
    borderRadius:20,
  },
  image_style:{height: 200, width: "100%" },
  back_button:{position:'absolute',zIndex:1,top:'5%'},
  scrollView:{
    flexGrow:1,
  },
  box_track_title:{
    paddingHorizontal:16,
    ...Typography.giloryBold_21_line_22,
    textAlign:'center',
    color:Colors.primaryGround900,
    marginTop:14,
    marginBottom:4,
  },
  Image_view_Container:{    
    marginLeft: 22,
    width: '65%',
    marginTop:26,
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicator: {
    position: "absolute",
    alignSelf: "center",
    marginVertical: 20,
  },
  ImpactAction:{
    textAlign:'center',
    paddingHorizontal:20,
    color:Colors.primaryGround900,
    textTransform:"uppercase",
    letterSpacing:0.24,
    ...Typography.gilorybold_12_line16,
  },
  mainContainer: {
    backgroundColor: Colors.newGroundGreen,
  },
  labelStyles: {
    color: Colors.lowContrastGround800,
  },
  backButton: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    height: 44,
    width: 44,
    borderRadius: 22,
    left: 10,
    zIndex: 1,
  },
  ItemTitle: {
    flex: 3,
  },
  image: {
    height: 80,
    width: 80,
    borderRadius: 80 / 2,
  },
  animatedImage: {
    width: 40,
    height: 40,
    borderRadius: 100,
    alignSelf: "flex-start",
    resizeMode: "cover",
    borderWidth:0.5,
  },
  dataText: {
    color: Colors.warmNaturalType,
    marginVertical: 26,
  },
  imageContainer: {
    marginEnd: 26,
    flex: 1,
  },
  button: {
    borderStyle: "solid",
    borderWidth: 1,
    backgroundColor: Colors.touchResponsiveItems,
  },
  ItemText: {
    color: Colors.touchResponsiveItems,
  },
  projectTitle: {
    paddingTop: 25,
    paddingHorizontal: 21,
    textTransform: "capitalize",
    color: Colors.primaryGround900,
  },
  projectDes: {
    marginTop: 6,
    paddingHorizontal: 21,
    color: Colors.primaryGround900,
  },
  description: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.white,
  },
  positionView: {
    position: "absolute",
    marginHorizontal: 26,
  },
  descriptionText: {
    color: Colors.primaryGround900,
    opacity:0.7,
    textTransform: "uppercase",
  },
  titleText: {
    marginTop:6,
    color: Colors.primaryGround900,
  },
  subText: {
    lineHeight: 24,
    marginTop: 10,
    fontSize: 16,
    color: Colors.white,
    textTransform: "lowercase",
  },
  items: {
    marginTop: 26,
    justifyContent: "space-between",
    flex: 1,
    flexDirection: "row",
  },
  title: {
    fontWeight: "600",
    fontSize: 24,
    color: Colors.white,
  },
  titleHeight: {
    flex: 1,
  },
  containerView: {
    backgroundColor:Colors.white,
    flex: 1,
  },
  ImageBackground: {
    justifyContent: "flex-end",
    width: "100%",
    flex: 1,
    height: "30%",
  },
  bottomSheet: {
    height: "100%",
    paddingTop: 15,
    paddingHorizontal: 30,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    backgroundColor: Colors.secondary,
  },
  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  imageIndicator: {
    position: "absolute",
    justifyContent: "center",
    marginHorizontal: 26,
  },
  indicatorView: {
    marginHorizontal: 26,
    marginTop:22,
    justifyContent: "center",
  },
  adminView: {
    width: "100%",
    marginTop: 56,
    backgroundColor: Colors.waterGreen,
  },
  leaderText: {
    color: Colors.primaryGround900,
    paddingHorizontal: 36,
  },
  leaderDes: {
    color: Colors.primaryGround900,
    paddingHorizontal: 36,
    marginTop: 8,
    marginBottom: 20,
  },
  leaderProfileView: {},
  leaderImg: {
    width: 95,
    height: 91,
    borderRadius: 100,
    marginLeft: 12,
    marginTop: 17,
  },
  btn: {
    backgroundColor: Colors.activeButtonColor,
    marginHorizontal: 36,
    marginVertical: 20,
  },
  heading: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },
  subHeading: {
    color: Colors.boldBlue,
    marginHorizontal: 26,
    marginTop: 4,
    textTransform: "uppercase",
  },
  subHeadingOne: {
    color: Colors.boldBlue,
    marginHorizontal: 26,
    textTransform: "uppercase",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 26,
    marginTop: 20,
  },
  infoView: {
    marginTop:20,
   marginHorizontal:20,
    borderColor:"3C3C3C",
    borderWidth:0.5,
    height:175,
    borderRadius:18,
    backgroundColor:Colors.partner_tab_color_white,
    shadowColor: "#000",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  infoNumbers: {
    color: Colors.newGreen,
    textAlign: "center",
    letterSpacing:0.64,
    ...Typography.giloryExtraBold_32_line32,
  },
  infoDetail: {
    width:86,
    color: Colors.primaryGround900,
    textAlign: "center",
    marginTop: 6,
    letterSpacing:0.28,
    textTransform: "uppercase",
    ...Typography.giloryExtraBold_14_line16
  },

  RecurringContainer: {
    marginBottom: 25,
    marginTop: 25,
    marginRight: 16,
    marginLeft: 13,
    width: 273,
    borderRadius: 9,
  },
  RecurringsubContainer: {
    height: 325,
    flexDirection: "row",
    backgroundColor: Colors.warmNeutralGround,
    borderRadius: 9,
  },
  RecurringImageBackground: {
    width: "100%",
    height: 143,
  },
  RecurringTitle: {
    color: Colors.black,
    marginBottom: 12,
    textTransform: "none",
  },
  headerTitle: {
    color: Colors.black,
    fontSize: 12,
    marginBottom: 5,
    textTransform: "none",
  },
  RecurringHeaderDate: {
    fontSize: 30,
    fontFamily: "gilroy-bold",
    color: Colors.black,
    textTransform: "uppercase",
  },
  RecurringDescription: {
    color: Colors.black,
  },
  top: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 13,
  },

  // Leader card style
  leaderTextTitle: {
    borderRadius: 45,
    textTransform: "uppercase",
    color: Colors.black,
  },
  leaderProfile: {
    marginBottom: 22,
    borderRadius: 15,
    marginHorizontal: 36,
    backgroundColor: Colors.boldBlue,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  leaderImage: {
    width: 90,
    height: 90,
    borderRadius: 100,
    marginLeft: 12,
    marginVertical: 17,
  },
  leaderView: {
    width: 90,
    height: 90,
    borderWidth: 2,
    borderColor: Colors.tagText,
    backgroundColor: Colors.contrastBlueNotForGround,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 45,
    marginLeft: 12,
    marginVertical: 17,
  },
  leaderContact: {
    color: Colors.lightGreen,
    textDecorationLine: "underline",
    marginTop: 10,
    marginBottom: 26,
  },
});
