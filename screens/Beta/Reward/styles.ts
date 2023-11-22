import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Dimensions, Platform, StyleSheet } from "react-native";
let deviceWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  containerScreen: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: 10,
  },
  scrollView: {
    paddingTop: "8%",
  },
  containerContent: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 42,
  },
  containerHeaderImage: {
    width: 135,
    height: 135,
    justifyContent: "center",
    alignItems: "center",
  },
  imageHeader: {
    width: "100%",
    height: "100%",
  },
  title: { paddingTop: 24 },
  textTitle: {
    fontSize: 32.04,
    fontFamily: "gilroy-semibold",
    fontWeight: "600",
    lineHeight: 38.45,
    color: "#253837",
    paddingBottom: 18,
  },
  invitePlaceholder: {
    width: "100%",
    backgroundColor: "#F6F7F7",
    borderRadius: 8,
    marginBottom:20,
    justifyContent: "center",
    alignItems: "center",
    height: 219,
  },
  prize: {
    paddingHorizontal: 16,
  },
  containerPrize: {
    borderWidth: 1.26,
    borderColor: "#253837 ",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  textPrizeDescription: {
    fontSize: 16,
    fontFamily: "gilroy-bold",
    fontWeight: "800",
    lineHeight: 22.4,
    color: "#253837",
    textAlign: "center",
  },
  containerBody: { paddingTop: 32, width: "100%", paddingBottom: 27 },
  rowHeaderDescription: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowDescription: {
    flexDirection: "row",
    paddingTop: 16,
  },
  iconDescription: {
    paddingLeft: 8,
    paddingRight: 24,
    justifyContent: "center",
    width: 55,
  },
  description: {
    flexShrink: 1,
  },
  textDescription: {
    color: "#253837",
    fontFamily: "gilroy-medium",
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 21,
  },
  textSubheader: {
    color: "#253837",
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 20,
    fontFamily: "gilroy-medium",
  },
  link: {
    color: "#029081",
    textDecorationLine: "underline",
    fontWeight: "500",
    lineHeight: 14,
    fontSize: 14,
  },
});
