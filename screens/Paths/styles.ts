import { StyleSheet } from 'react-native';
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
    flex: 1,
    paddingTop: 35,
    backgroundColor: Colors.boldBlue
  },
  previewScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround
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
    alignSelf: 'flex-start',
    marginHorizontal: 10,
    height:44,width:44,
    justifyContent:'center',
    alignItems:'center'
  },
  trackTitleText: {
    ...Typography.Headinglarge,
    color: Colors.warmNaturalType,
    marginHorizontal: 26,
    marginTop: 24
  },
  positionView: {
    // position: 'absolute',
    // marginHorizontal: 26,
    // marginTop: 74,
  },
  indicatorView: {
    marginHorizontal: 26,
    marginTop: 25,
    justifyContent: 'center',
  },
  animatedImage: {
    width: 64,
    height: 64,
    borderRadius: 100,
    alignSelf: 'flex-start',
    resizeMode: 'cover',
  },
  partnerTitleText: {
    ...Typography.SubHeader2,
    marginHorizontal: 26,
    textTransform: 'uppercase',
    color: Colors.motivateToStart,
    marginTop: 10
  },
  trackImage: {
    height: 280,
    width: '100%',
  },
  trackImageOne: {
    height: 310,
    width: '100%',
  },
  previewDescription: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    marginTop: 41
  },
  previewBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.activeButtonColor,
    marginVertical: 33,
    borderRadius: 44,
    height: 44
  },
  buttonLabel: {
    color: Colors.primaryGround900,
    textTransform: "none",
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