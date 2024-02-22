import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { Dimensions, Platform, StyleSheet } from "react-native";
let deviceWidth = Dimensions.get("window").width;

export const styles = StyleSheet.create({
  containerScreen: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex:1,
    padding: 8,
  },
  number:{
    alignSelf:"center",
    paddingTop:5,
    paddingRight: 24,
    ...Typography.gilroy_medium24_line,
    color:Colors.primaryGround900,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  itemNumber: {
    marginRight: 5,
    fontWeight: 'bold',
  },
  itemText: {
    fontSize: 18,
  },
  actionView: {
    width: "95%",
    height: 178,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 38,
  },
  gradient: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  animatedView: {
    alignSelf: "center",
    borderRadius: 8,
  },
  scrollView: {
    paddingTop: "8%",
  },
  containerContent: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 30,
  },
  containerHeaderImage: {
    width: "87%",
    flexDirection: "row",
    height: 129,
    justifyContent: "space-between",
    marginBottom: 30,
  },
  imageHeader: {
    width: "100%",
    height: "100%",
  },
  title: { justifyContent: "center", flex: 1,marginTop:20,paddingLeft:'5%'  },
  date: {
    alignSelf: "center",
    marginTop: 4,
    ...Typography.giloryRegular_16_line20,
    color: Colors.primaryGround900,
  },
  heading: { 
    marginTop:5,
    ...Typography.gilory_bold_24_31,
     color: Colors.primaryGround900,
    textAlign:'center',
   },
   or:{
    paddingVertical:5,
    alignSelf:'center',
    color:Colors.primaryGround900,
    ...Typography.giloryMedium_16_line20,

   },
  textTitle: {
    fontSize: 32.04,
    fontFamily: "gilroy-semibold",
    fontWeight: "600",
    lineHeight: 38.45,
    color: "#253837",
  },
  invitePlaceholder: {
    width: "100%",
    backgroundColor: "#F6F7F7",
    borderRadius: 8,
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
    height: 219,
  },
  endText:{
    ...Typography.gilroy_semibold16_line20,
    color:Colors.primaryGround900,
    alignSelf:'center',
    paddingVertical:5,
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
  containerBody: { paddingTop: 32, width: "100%", paddingBottom: 27,paddingHorizontal:5 },
  rowHeaderDescription: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowDescription: {
    flexDirection: "row",
    marginTop: 16,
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
    ...Typography.giloryMedium_16_line21,
  },
  textSubheader: {
    color: "#253837",
    fontSize: 20,
    fontWeight: "600",
    lineHeight: 20,
    fontFamily: "gilroy-semibold",
  },
  link: {
    color: "#029081",
    fontFamily: "gilroy-medium",
    textDecorationLine: "underline",
    fontWeight: "500",
    lineHeight: 14,
    fontSize: 14,
  },
});
