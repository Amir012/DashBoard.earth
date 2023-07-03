import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  pledgeMain: {
    flex: 1,
    backgroundColor: Colors.secondrySkyGround,
  },
  pledgeScroll: {
    flexGrow: 1,
    marginTop: 35,
    backgroundColor: Colors.secondrySkyGround,
  },
  headerView: {
    flexDirection: "row",
    marginTop:10,
    justifyContent: "space-between",
    paddingRight:26,
  },
  headerRowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
  },
  pledgeTitle: {
    marginHorizontal: 26,
    textAlign: "center",
    marginTop: 26,
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
  },
  pledgeImg: {
    height: 200,
    width: "50%",
    resizeMode: "cover",
    marginTop: 40,
    alignSelf: "center",
  },
  pledgeHeading: {
    ...Typography.HeadingSmall,
    color: Colors.black,
    marginHorizontal: 26,
    marginTop: 40,
  },
  pledgeContainer: {
    marginHorizontal: 26,
    marginTop: 30,
    flexDirection: "row",
  },
  markDownView: {
    marginTop: -5, 
    paddingEnd: 26
  },
  pledgeDes: {
    ...Typography.Bodyregular,
    alignSelf: "center",
    marginLeft: 15,
    marginRight: 26,
    color: Colors.black,
  },
  pledgeBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 52,
    marginBottom: 52,
  },
  pledgeSkipBtn: {
    position: "absolute",
    bottom: 28,
    alignSelf: "center",
  },
  pledgeSkipBtnText: {
    ...Typography.hyperLinkSmall,
    color: Colors.black,
    textAlign: "center",
    textDecorationLine: "underline",
  },

  // Pledge Success Screen
  pledgeSuccessMain: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  pledgeSuccessScroll: {
    flexGrow: 1,
    marginTop: 35,
    backgroundColor: Colors.waterGreen,
  },
  thankyouTextOne: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 40,
    textAlign: "left",
  },
  thankyouText: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 40,
    textAlign: "center",
  },
  pledgeSuccessImg: {
    height: 211,
    width: "100%",
    marginTop: 40,
    alignSelf: "center",
  },
});

export const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading1: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading4: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  text: {
    fontSize: 15,
    lineHeight: 19,
    color: Colors.primaryGround900,
    paddingHorizontal: 15,
    marginBottom: 0,
    width: "100%",
    alignSelf: "center",
  },
  link: {
    textDecorationLine: "underline",
    color: Colors.newGroundGreen,
  },
});
