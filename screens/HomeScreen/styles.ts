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
    width: 108,
    color: Colors.black,
    ...Typography.OnboardingBranding
  },
  seeall: {
    color: Colors.BottomGreen,
    ...Typography.memberText,
  },
  mainView: {
    height: 280,
    width: "100%",
  },

  // More Path Tab
  morePathMain: {
    flex: 1,
    backgroundColor: "#FFFDF5",
  },
  morePathMainContainer: {
    width: 311,
    marginHorizontal: 5,
    marginTop: 6,
    backgroundColor: "#3A3AA5",
    borderRadius: 9,
  },

  morePathImage: {
    width: 311,
    height: 123,
  },
  morePathTitle: {
    width: 264,
    marginHorizontal: 24,
    marginTop: 5,
    color: Colors.warmNaturalType,
    ...Typography.OnboardingBranding
  },
  morePathDescription: {
    width: 261,
    marginHorizontal: 26,
    color: Colors.warmNaturalType,
    paddingVertical: 10,
    ...Typography.Tree_Plant_Paragraph
  },

  Impact: {
    marginTop: 25,

    width: 236,
    marginLeft: 23,
    color: Colors.black,
    ...Typography.OnboardingBranding,

    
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
    paddingLeft: 23,
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 20,
    letterSpacing: 0.02,
    textAlign: "left",
    color: Colors.BottomGreen,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  topicContainer: {
    borderWidth: 1,
    borderColor: "#ecd9d9",
    borderBottomWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 38,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    margin: 5,
    backgroundColor: "#FFF",
  },
  cateview: {
    display: "flex",
    flexDirection: "row",
  },
  topicText: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 5,
  },
  tags: {
  ...Typography.TagsText,
    borderWidth: 1.5,
    borderColor: Colors.BottomGreen,
    color: Colors.black,
    borderRadius: 20,
    padding: 12,
  },
  selectedtags:{
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: 10,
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
  socialImg: {
    alignSelf: "center",
    marginVertical: 12,
    height: 180,
    width: 382,
    borderRadius: 20,
    resizeMode:'cover',
    paddingBottom:20
  },
  backButton: {
    marginTop: 29,
    paddingLeft: 20,
  },
backButton: {
  marginTop:29,
  paddingLeft: 20,
},
filtercall:{
  backgroundColor:'red'
},

});