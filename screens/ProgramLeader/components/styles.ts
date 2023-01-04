import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "97%",
    marginTop: 20,
  },
  tab: {
    alignItems: "center",
    width: "30%",
  },
  firstTab: {
    borderColor: Colors.dark,
  },
  iconContainer: {
    justifyContent: "center",
    width: 78,
    height: 78,
    borderRadius: 100,
  },
  tabText: {
    width: "100%",
    marginTop: 12,
    color: Colors.primaryGround900,
    textAlign: "center",
    textTransform: "uppercase",
  },
  numbersText: {
    position: "absolute",
    alignSelf: "center",
    color: Colors.primaryGround900,
  },
  activeText: {
    color: Colors.boldGreenGround,
  },

  // Program Action Screen UI
  screen: {
    flex: 1,
  },
  screenWrapper: {
    paddingTop: 25,
    paddingHorizontal: 26,
    paddingBottom: 10,
  },
  image: {
    width: "100%",
    alignSelf: "center",
    height: 186,
    marginBottom: 10,
    resizeMode: "cover",
    borderRadius: 15,
    marginTop: 12,
  },
  source: {
    color: Colors.mainlyGreen,
    fontSize: 12,
    textAlign: "right",
    flexDirection: "row",
    lineHeight: 22,
    marginRight: 10,
  },
  link: {
    color: Colors.primaryGround900,
    textDecorationLine: "underline",
    marginLeft: 5,
  },
  text: {
    color: Colors.boldBlue,
  },
  buttons: {
    borderColor: Colors.boldBlue,
    padding: 5,
    justifyContent: "center",
    marginLeft: 10,
    width: "50%",
    marginRight: 5,
    borderWidth: 1,
    flexDirection: "row",
    marginTop: 10,
    alignItems: "center",
    borderRadius: 20,
  },
  multiStepWrapper: {
    width: "100%",
    marginBottom: 10,
  },
  multiStepCountText: {
    marginBottom: 10,
  },
  settingModal: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  button: {
    paddingHorizontal: 26,
    marginVertical: 26,
    marginBottom: 30,
    backgroundColor: Colors.lightGreen,
  },
  buttonLabel: {
    color: Colors.primaryGround900,
  },
  actionHeading: {
    color: Colors.mainlyBlue,
    textTransform: "uppercase",
    ...Typography.LabelText,
    marginTop: 16,
  },
  actionTitle: {
    color: Colors.primaryGround900,
    marginTop: 16,
    ...Typography.OnboardingType,
    textTransform: "capitalize",
  },
});

export const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.Actiontitles,
    textTransform: "uppercase",
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  checkbox: {
    paddingBottom: 20,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  list_item: {
    color: "white",
  },
  text: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});

export const Plant_Tree_css = StyleSheet.create({
  Plant_Tree_Input: {
    color: Colors.primaryGround900,
    ...Typography.Actiontitles,
    marginHorizontal: 25,
    marginRight:30
  
  },
  Plant_Tree_Heading_Prgraph: {
    color: Colors.primaryGround900,
    marginHorizontal: 25,
    // fontFamily: "Lato_700Bold",
    ...Typography.Tree_Plant_Paragraph,
    paddingBottom: 10,
  },
  image_Main: {
    height: 200,
    width: 335,
    borderRadius: 15,
    marginHorizontal: 25,
    marginVertical:20
  },
});
