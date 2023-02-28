import Colors from "constants/Colors";
import Typography from "constants/Typography";
// import typography from "native-base/lib/typescript/theme/base/typography";
import { Platform, StyleSheet } from "react-native";
export const styles = StyleSheet.create({


  inerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
    // marginTop: 30,
  },
  inerContainer1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
    // marginTop: 10,
  },
  title: {
    // display: 'flex', flexDirection: 'row', justifyContent: 'space-between',backgroundColor:'red'
  },
  featured: {
    height: 20,
    width: 108,
    // marginTop: 5,
    fontFamily: 'Inter',
    fontSize: 21,
    lineHeight: 20,
    letterSpacing: 0.02,
    fontWeight: "700",
    color: Colors.BottomGreen,

  },
  seeall: {
    color: Colors.BottomGreen,
    marginTop: -3,
    marginRight: 30,
    fontFamily: 'Lato',
    fontWeight: '800',
  },
  mainView: {
    height: 260, width: '100%'
  },

  // More Path Tab
  morePathMain: {
    flex: 1,
    backgroundColor: '#FFFDF5',
  },
  morePathMainContainer: {
    width: 311,
    marginHorizontal: 5,
    marginTop: 6,
    backgroundColor: '#3A3AA5',
    borderRadius: 9
  },

  //FlatList Image
  morePathImage: {
    width: 311,
    height: 123,

  },
  morePathTitle: {
    height: 50,
    width: 264,
    marginHorizontal: 24,
    marginTop: 5,
    fontFamily: 'Lato',
    fontSize: 20,
    fontWeight: '700',
    color: '#FAF6EA',
    // backgroundColor:'red',


  },
  morePathDescription: {
    height: 40,
    width: 261,
    fontFamily: 'Lato',
    fontWeight: '700',
    marginHorizontal: 26,
    color: '#FAF6EA',
    fontSize: 16,
  },

  Impact: {
    marginTop: 19,
    height: 20,
    width: 236,
    marginLeft: 23,
    ...Typography.fonts,
    fontSize: 20,
    lineHeight: 20,
    letterSpacing: 0.02,
    textAlign: "left",
    fontWeight: '700',
    color: Colors.BottomGreen,
  },
  // image: {
  //   height: 180,
  //   width: '100%'
  // },
  image2: {
    paddingRight: 23,
    // backgroundColor:'red',
    paddingLeft: 23,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 10,
    height: 180,
    width: 344,
    borderRadius: 20,

  },
  explore: {
    paddingLeft: 23,
    // marginTop: 20,
    fontFamily: 'Inter',
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 20,
    letterSpacing: 0.02,
    textAlign: 'left',
    //Sprint 35 Color
    color: Colors.BottomGreen,
  },
  container: {
    flex: 1,
    justifyContent: 'center'

  },
  topicContainer: {
    borderWidth: 1,
    borderColor: '#ecd9d9',
    borderBottomWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    margin: 5,
    backgroundColor: '#FFF'
  },
  cateview: {
    display: 'flex', flexDirection: "row"
  },
  topicText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 5
  },

  tags: {
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: 10,
    // width: 90,
    fontFamily: 'Lato',
    fontWeight: '400',
    height: 40,
    top: 10,
    borderStyle: "solid",
    borderWidth: 1.5,
    borderColor: Colors.BottomGreen,
    color: 'black',
    borderRadius: 20,
  },
  selectedtags:{
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: 10,
    // width: 90,
    fontFamily: 'Lato',
    fontWeight: '400',
    height: 40,
    top: 10,
    borderStyle: "solid",
    borderWidth: 1.5,
    borderColor: '#C9EBD4',
    color: 'black',
    borderRadius: 20,
    backgroundColor:'#C9EBD4'
  },
  //swiper
  socialImg: {
    alignSelf: 'center',
    marginTop: 5,
    height: 180,
    width: 342,
    borderRadius: 10,
    // paddingHorizontal: 23
    paddingLeft:20,
    paddingRight:23,
  },
//new file
backButton: {
  marginTop:29,
  paddingLeft: 20,
},
filtercall:{
  backgroundColor:'red'
},

});

// morePathSubContainer: {
//   height:320,
//   width:311,
//   backgroundColor: 'transparent',
//   borderRadius:90,
// },