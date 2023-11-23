import { Platform, StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  // Path Discover Screen
  main: {
    flex: 1,
    backgroundColor: Colors.BottomGreen,

  },
  background: {
    height: 128,
    width: '100%',
    backgroundColor: Colors.BottomGreen,
  },
  backButton: {
    marginTop: 45,
    paddingLeft: 26,
    padding: 5,
    marginBottom: 10,
  },
  loading:{
    flex:1, 
    justifyContent:'center', 
    backgroundColor: Colors.warmNeutralGround
  },

//   backButton:{
//     paddingTop:51,
//     paddingLeft:15,
//     color:'black',
// },
  // Path Preview Screen 
  previewMain: {
    paddingTop: Platform.OS === "android" ? "7%" : "1%",
    flex: 1,
    backgroundColor:Colors.new_screen_white,
  },
  previewScroll: {
    flexGrow: 1,
    backgroundColor: Colors.new_screen_white
  },
  previewHeaderImage: {
    height: 220,
    width: '100%',
    position: 'absolute',
    marginTop: -40
  },
  previewHeaderImageOne: {
    height: 230,
    width: '100%',
    position: 'absolute',
    marginTop: -10
  },
  previewBackButton: {
    height:44,width:44,
    justifyContent:'center',
    alignItems:'center'
  },
  trackTitleText: {
    ...Typography.gilroy_semibold_32_38,
    color: Colors.primaryGround900,
    paddingHorizontal:21,
    textAlign:"center",
    marginTop: 28,
    marginBottom:10,
  },
  indicatorView: {
    marginHorizontal: 26,
    marginTop: 8,
    justifyContent: 'center',
  },
  animatedImage: {
    width: 64,
    height: 64,
    borderRadius: 100,
    alignSelf: 'flex-start',
    resizeMode: 'cover',
    borderWidth:0.5,
  },
  partnerTitleText: {
    ...Typography.SubHeader2,
    marginHorizontal: 21,
    textTransform: 'uppercase',
    color: Colors.primaryGround900,
    opacity:0.7,
    marginTop: 10,
  },
  trackImage: {
    height: 180,
    alignSelf:'center',
    borderRadius:18,
    width: '91%',
  },
  parnterImage:{
    height:180,
    width:"91%",
    borderRadius:20,
    borderWidth:0.3,
    alignSelf:'center'
  },
  trackImageOne: {
    height: 180,
    alignSelf:'center',
    borderRadius:18,
    width: '91%',
  },
  previewDescription: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    marginTop: 41
  },
  previewBtn: {
    marginHorizontal: 21,
    backgroundColor: Colors.primaryGround900,
    marginVertical: 33,
    borderRadius: 44,
    height: 56
  },
  buttonLabel: {
    color: Colors.white,
    // textTransform: "none",
  },

  // Program Congrats
  congratsMain: {
    flex: 1,
    marginTop: 25,
    justifyContent: 'space-around',
    backgroundColor: Colors.boldBlue,
  },
  congratsHeaderTitle: {
    marginTop: 70,
    color: Colors.warmNaturalType,
    textAlign: 'center',
  },
  congratsDescription: {
    color: Colors.warmNaturalType,
    paddingHorizontal: 26,
    marginTop: 20,
  },
  congratsImage: {
    height: 450,
    width: '100%',
    marginTop: 26,
  },
  congratsBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginTop: 40,
    marginHorizontal: 29,
    marginBottom: 62,
    alignSelf: 'center',
  },
});

export const mdStyles = StyleSheet.create({
  heading1: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: Colors.mainlyGreen,
  },
  heading2: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: Colors.mainlyGreen,
  },
  heading3: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: Colors.mainlyGreen,
  },
  list_item: {
    color: 'black',
    paddingVertical: 10
  },
  bullet_list: {
    marginVertical: 10
  },
  body: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
    marginHorizontal: 26
  },
});