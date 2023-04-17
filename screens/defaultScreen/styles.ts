import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  // Default Congrats
  congratsMain: {
    flex: 1,
    marginTop: 25,
    backgroundColor: Colors.boldBlue,
  },
  congratsMaindefault: {
    flex: 1,
    marginTop: 25,
    backgroundColor: Colors.warmNeutralGround,
  },
  MoreInfoText: {
    color: Colors.boldBlue,
    fontFamily: "gilroy-bold",
    fontSize: 20,
    textTransform: "none",
    paddingHorizontal: 10,
  },
  congratsHeaderTitle: {
    marginTop: 45,
    color: Colors.warmNaturalType,
    textAlign: "center",
  },
  congratsHeaderTitle1: {
    marginTop: 45,
    color: Colors.newGroundGreen,
    textAlign: "center",
  },
  congratsDescription: {
    color: Colors.warmNaturalType,
    paddingHorizontal: 26,
    marginTop: 20,
  },
  congratsDescription1: {
    color: Colors.black,
    // paddingHorizontal: 26,
    marginTop: 20,
    textAlign: "center",
  },
  congratsImage: {
    height: 450,
    width: "100%",
    marginTop: 26,
  },
  congratsImage1: {
    height: 400,
    width: "100%",
  },
  congratsBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginTop: 90,
    marginHorizontal: 29,
    alignSelf: "center",
  },

  // Network Error Screen
  title: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  btn: {
    marginTop: 100,
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
  },

  // Great Job Overlay
  greatJobOverlayBackground: {
    backgroundColor: Colors.secondrySkyGround,
    width: "100%",
    height: "100%",
  },
  greatJobOverlay: {
    paddingHorizontal: 30,
    marginTop: 30,
    zIndex: 1,
  },
  greatJobOverlayHeaderTitle: {
    ...Typography.HeadingMedium,
    color: Colors.newGroundGreen,
    textTransform: "none",
    fontSize: 30,
    paddingTop: 120,
    textAlign: "center",
  },
  did_You_Know: {
    ...Typography.HeadingMedium,
    paddingTop: 60,
  },
  ///
  greatJobOverlayContainer: {
    flexGrow: 1,
    marginTop: 90,
    justifyContent: "center",
    backgroundColor: Colors.secondrySkyGround,
  },

  greatJobOverlayContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 15,
  },
  greatJobOverlayBottomContent: {
    width: "100%",
    alignItems: "center",
    marginTop: 30,
    paddingHorizontal: 25,
  },
  Overlay_Image: {
    width: "100%",
    resizeMode: "contain",
    position: "absolute",
    top: 160,
    zIndex: 0,
  },

  // Nice Job Modal
  niceJobModalContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  niceJobModalContainerRadius: {
    padding: 26,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flex: 1,
    backgroundColor: Colors.boldGreenGround,
  },
  niceJobModalTitle: {
    ...Typography.Label,
    color: Colors.white,
    textAlign: "center",
    width: "85%",
    paddingLeft: 40,
    textTransform: "uppercase",
  },
  niceJobModalImpact: {
    ...Typography.HeadingMedium,
    color: Colors.mainlyGreen,
    paddingLeft: 26,
    marginTop: 50,
    marginBottom: 20,
  },
  niceJobModalMaybeLater: {
    alignSelf: "center",
    paddingHorizontal: 15,
  },
  niceJobModalArrowDown: {
    flexDirection: "row",
    marginBottom: 10,
    justifyContent: "space-between",
  },

  // Nice Job Quantitative
  qunatitativeContainer: {
    backgroundColor: Colors.warmNeutralGround,
    flexGrow: 1,
    justifyContent: "center",
  },
  quantitativeMainContainer: {
    flexDirection: "row",
    color: Colors.black,
    justifyContent: "center",
    marginBottom: 10,
  },
  quantitativeHeaderTitle: {
    ...Typography.Headinglarge,
    color: Colors.mainlyGreen,
    marginTop: 60,
  },
  quantitativeImage: {
    top: 0,
    right: 0,
    marginRight: -145,
    position: "absolute",
    resizeMode: "cover",
  },
  quantitativeiImageLeft: {
    position: "absolute",
    resizeMode: "cover",
    marginLeft: 10,
    bottom: -20,
  },
  quantitativeBottomContent: {
    width: "100%",
    marginVertical: 30,
    paddingHorizontal: 25,
  },
  quantitativeTitleText: {
    ...Typography.NumericMedium,
    alignSelf: "center",
    marginTop: 52,
    color: Colors.boldBlue,
  },
  quantitativeBoxStyle: {
    width: "40%",
    height: "80%",
    margin: 20,
  },
  quantitativeDailyShower: {
    ...Typography.NumericSmall,
    alignSelf: "center",
    color: Colors.brown,
  },
  quantitativeDailyShowerOne: {
    ...Typography.NumericSmall,
    alignSelf: "center",
    color: Colors.accentYellow,
  },
  quantitativeSmallTextTilte: {
    ...Typography.Label,
    textAlign: "center",
    paddingHorizontal: 5,
    color: Colors.primaryGround900,
    textTransform: "none",
  },
});

export const NiceJobQuantitativeMdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: "white",
  },
  text: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    paddingHorizontal: 35,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});

export const NiceJobModalMdStyle = StyleSheet.create({
  heading2: {
    ...Typography.HeadingSmall,
    textTransform: "uppercase",
    color: Colors.white,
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
    color: Colors.waterGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: "white",
  },
  text: {
    ...Typography.Bodyregular,
    color: Colors.white,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});

export const GreatJobOverlayMdStyles = StyleSheet.create({
  heading1: {
    ...Typography.HeadingSmall,
    textAlign: "center",
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
    // paddingHorizontal: 10,
    paddingVertical: 10,
  },
  heading2: {
    ...Typography.HeadingSmall,
    textAlign: "center",
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
    // paddingHorizontal: 10,
    paddingVertical: 10,
  },
  heading3: {
    fontSize: 20,
    // paddingHorizontal: 30,
    paddingVertical: 10,
    fontWeight: "bold",
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  list_item: {
    color: "black",
    paddingVertical: 10,
  },
  bullet_list: {
    marginVertical: 10,
  },
  body: {
    ...Typography.Bodyregular,
    // paddingHorizontal: 30,
    color: Colors.primaryGround900,
    marginBottom: 0,
  },
});
