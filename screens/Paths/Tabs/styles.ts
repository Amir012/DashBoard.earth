import { StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export const styles = StyleSheet.create({
  // Path Tab Bar
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
  },
  tabView: {
    width: "50%",
    height: 57,
    marginTop: -56,
    justifyContent: "center",
  },
  tabText: {
    alignSelf: "center",
    ...Typography.HeadingSmall,
    color: Colors.BottomGreen,
  },
  tabTextSimple: {
    color: Colors.warmNeutralGround,
    ...Typography.HeadingSmall,
    alignSelf: "center",
  },

  animatedImage: {
    width: 64,
    height: 64,
    borderWidth: 0.5,
    borderRadius: 100,
    alignSelf: "flex-start",
    resizeMode: "cover",
  },
  indicatorView: {
    marginLeft: 26,
    marginTop: -40,
    justifyContent: "center",
  },
  // My Path Tab
  myPathMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
    justifyContent: "center",
  },
  myPathScroll: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  myPathContainer: {
    marginHorizontal: 26,
    marginBottom: 24,
    borderRadius: 10,
    backgroundColor: Colors.warmNaturalType,
    borderColor: Colors.mainlyBlue,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  myPathContainerOne: {
    marginHorizontal: 26,
    marginTop: 24,
    borderRadius: 10,
    backgroundColor: Colors.boldBlue,
  },
  myPathImg: {
    width: "100%",
    height: 140,
    // marginLeft: -2,
  },
  myPathTitle: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 8,
    ...Typography.HeadingSmall,
  },
  emptyMyPathState: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginVertical: 60,
    ...Typography.HeadingSmall,
  },
  myPathProgress: {
    height: 10,
    borderRadius: 50,
    backgroundColor: Colors.suvaGray,
    marginBottom: 12,
  },
  myPathSubContainer: {
    borderRadius: 13,
    backgroundColor: Colors.boldBlue,
    marginBottom: 12,
  },
  myPathRowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 12,
    alignItems: "center",
    marginTop: 16,
  },
  myPathNextText: {
    color: Colors.white,
    ...Typography.ButtonCopy,
    width: "86%",
    textTransform: "uppercase",
  },
  myPathButton: {
    backgroundColor: Colors.activeButtonColor,
    marginTop: 15,
    height: 35,
    width: "65%",
    alignSelf: "center",
    marginBottom: 22,
  },
  myPathHideButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    right: 17,
    position: "absolute",
    marginTop: 12,
  },
  myPathHideButtonOne: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
  },
  myPathHideBtnText: {
    color: Colors.white,
    ...Typography.hideButton,
    marginRight: 7,
  },
  loadMoreBtn: {
    color: Colors.boldBlue,
    textDecorationLine: "underline",
    ...Typography.loadMoreButton,
  },
  loadMoreButtonView: {
    alignSelf: "center",
    marginTop: 17,
    marginBottom: 33,
  },
  myPathHideTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 24,
    textTransform: "uppercase",
    marginTop: 13,
  },
  myPathHideDes: {
    ...Typography.Label,
    color: Colors.boldBlue,
    marginHorizontal: 24,
    textTransform: "uppercase",
    marginTop: 3,
    marginBottom: 10,
  },
  myPathHideRowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 24,
    alignItems: "center",
    marginVertical: 4,
  },
  myPathCompletedText: {
    color: Colors.warmNeutralGround,
    ...Typography.hideButton,
    textTransform: "uppercase",
  },

  // More Path Tab
  morePathMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
    justifyContent: "center",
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
  morePathMainContainer: {
    borderRadius: 13,
    backgroundColor: Colors.accentCoral,
    marginHorizontal: 26,
    marginTop: 24,
  },
  morePathSubContainer: {
    backgroundColor: Colors.warmNaturalType,
    borderRadius: 13,
    width: "99%",
    alignSelf: "center",
  },
  morePathImage: {
    width: "101.3%",
    marginLeft: -2.5,
    height: 156,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },
  morePathTitle: {
    marginHorizontal: 26,
    marginTop: 15,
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
    ...Typography.BodyregularFontWeight,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    marginTop: 10,
    marginBottom: 24,
  },
  morePathBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginVertical: 16,
    height: 35,
    width: "65%",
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

  // Path Onboarding
  pathOnboardingHeading: {
    ...Typography.Headinglarge,
    alignSelf: "flex-end",
    marginRight: 26,
    marginTop: 11,
    color: Colors.primaryGround900,
  },
  pathOnboardingRowView: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginHorizontal: 26,
    marginTop: 22,
  },
  pathOnboardingSubHeading: {
    ...Typography.hyperLinkSmall,
    marginHorizontal: 26,
    marginTop: 8,
    marginBottom: 16,
    color: Colors.black,
  },

  // Program Screen Modal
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
  emptyText: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: "center",
    paddingHorizontal: 26,
    marginTop: 29,
  },
  emptyTextOne: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: "center",
    paddingHorizontal: 26,
    marginTop: 9,
  },
  emptyPathView: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  emptyImage: {
    width: "100%",
    height: 358,
  },
});
