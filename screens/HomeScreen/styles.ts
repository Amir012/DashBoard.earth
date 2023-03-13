import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Dimensions, Platform, StyleSheet } from "react-native";
let deviceWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  inerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
  },
  programActionButtonText: {
    color: Colors.warmNaturalType,
    textAlign: 'center',
    textTransform: 'uppercase',
    paddingBottom: 17,
    paddingTop: 13,
  },
  HomeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 20,
    alignItems: "center",
    marginBottom:10
  },
  inerContainer1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingRight: 40,
  },

  featured: {
    width: 108,
    color: Colors.BottomGreen,
    ...Typography.HomeScreen_heading,
  },
  seeall: {
    color: Colors.BottomGreen,
    ...Typography.HomeScreen_seeall,
    fontWeight: '800'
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
    height: 290,
    backgroundColor: Colors.boldBlue,
    borderTopRightRadius: 9,
    borderTopLeftRadius: 9,
  },

  morePathImage: {
    width: 273,
    height: 123,
  },
  morePathTitle: {
    width: 273,
    paddingHorizontal: 24,
    marginTop: 12,
    color: Colors.warmNaturalType,
    ...Typography.OnboardingBranding,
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
    marginTop: 25,
    width: 236,
    marginLeft: 20,
    color: Colors.BottomGreen,
    ...Typography.HomeScreen_heading,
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
    // fontWeight: "700",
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
    paddingRight: Platform.OS === 'ios' ? 6 : 10, marginBottom: 11
  },
  tags: {
    ...Typography.TagsText,
    borderWidth: 1.5,
    borderColor: Colors.BottomGreen,
    alignSelf: "center",
    color: Colors.black,
    borderRadius: 20,
    padding: 12,
  },
  selectedtags: {
    ...Typography.TagsText,
    backgroundColor: Colors.waterGreen,
    padding: 12,
    borderRadius: 20,
    overflow: "hidden",
  },
  socialImg: {
    alignSelf: "center",
    marginVertical: 10,
    height: 180,
    width: "90%",
    borderRadius: 20,
    resizeMode: "cover",
    paddingBottom: 20,
  },
  backButton: {
    marginTop: 29,
    paddingLeft: 20,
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
});
export const mdStyles = StyleSheet.create({
  heading1: {
    ...Typography.HeadingSmall,
    textTransform: "none",
    marginHorizontal: 5,
    color: Colors.warmNaturalType,
  },
  heading2: {
    ...Typography.HeadingSmall,
    textTransform: "none",
    marginTop: 5,
    color: Colors.warmNaturalType,
  },
  heading3: {
    ...Typography.HeadingSmall,
    textTransform: "none",
    color: Colors.warmNaturalType,
  },
  text: {
    fontSize: 15,
    paddingHorizontal: 25,
    marginBottom: 0,
    width: "100%",
    alignSelf: "center",
    color: Colors.warmNeutralGround,
    height: 22,
  },
});
