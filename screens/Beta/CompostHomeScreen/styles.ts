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
  main_container_fork3: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: Platform.OS === "ios" ? "5%" : "3%",
  },
  morePathMain: {
    flex: 1,
    backgroundColor: "white",
  },
  HomeContainer: {
    flex: 1,
    justifyContent: "center",
    marginBottom: 20,
  },

  featured: {
    width: "100%",
    paddingHorizontal: 20,
    paddingTop: "5%",
    color: Colors.primaryGround900,
    textAlign: "center",
    ...Typography.gilroy_semibold28,
  },
  gradient: {
    width: 233,
    height: 233,
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 150,
    marginTop: 10,
    paddingTop: "0.1%",
  },
  graident_text: {
    ...Typography.gilroy_bold_button,
  },
  weeklyLoggedText: {
    marginVertical: 40,
    height: 40,
    borderRadius: 200,
    backgroundColor: "#EEEFEF",
    width: "80%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  Text: {
    ...Typography.Beta_terms_condidtion,
  },
  scrollView: {
    paddingHorizontal: 17,
    flexDirection: "row",
  },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  selectedItem: {
    borderBottomColor: Colors.lightGreen, // Change this to your desired color
  },
  itemText: {
    ...Typography.Horizontal_text,
    color: Colors.primaryGround900,
  },
  YourImpact_card_Text: { textAlign: "center", paddingHorizontal: 25,...Typography.Actiontitles },
  YourImpact_card_text_2:{textAlign:'center',paddingHorizontal:20,...Typography.gilroy_medium,paddingTop:10}
});
