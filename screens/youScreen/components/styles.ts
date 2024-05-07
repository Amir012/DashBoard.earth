import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { StyleSheet, Dimensions } from 'react-native';

const width = Dimensions.get('window').width;
export const styles = StyleSheet.create({
  backButtonRowView: {
    flexDirection: 'row',
    marginHorizontal: 26,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'space-between',

  },
  noProgramImage: {
    height: 209,
    alignSelf: 'center',
    marginHorizontal: 26,
    marginTop: 26,
  },
  congratsBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginTop: 30,
    height: 45,
    width: "88%",
    alignSelf: "center",
    marginLeft: 29,
    marginRight: 33,
    borderRadius: 20,
  },
  congratsBtnText: {
    ...Typography.ButtonCopy,
  },
  noProgramTitle: {
    ...Typography.HeadingMedium,
    marginTop: 20,
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.newGroundGreen,
  },
  noProgramBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginBottom: 200,
    marginTop: 100,
  },
  backButton: {
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
    height: 44,
  },
  versionTwoTitle: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    color: Colors.mainlyGreen,
    marginTop: 13,
  },
  versionTwoDes: {
    ...Typography.Bodyregular,
    marginTop: 10,
    color: Colors.mainlyGreen,
    marginHorizontal: 26,
  },
  versionTwoBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 79,
    marginBottom: 260,
  },
  // You Button
  youButtonMain: {
    paddingHorizontal: 26,
    backgroundColor: Colors.waterGreen,
    flexDirection: 'row',
    paddingVertical: 22,
  },
  youButtonContainer: {
    flex: 1,
    marginRight: 26,

  },
  youButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  youButtonIcon: {
    width: 19,
    height: 19,
  },
  youButtonTitle: {
    ...Typography.HeadingSmall,
    color: Colors.mainlyGreen,
    marginLeft: 6,
  },
  youButtonDes: {
    ...Typography.Bodyregular,
    marginTop: 6,
    color: Colors.primaryGround900,
  },
  // Your Actions Card
  yourActionCardContainer: {
    marginHorizontal: 26,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  yourActionContent: {
    flex: 1, marginRight: 38
  },
  yourActionCardTitle: {
    fontFamily: 'gilroy-extrabold',
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 22,
    color: "#22302F",
  },
  yourActionCardDes: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginTop: 4,
  },
  yourActionCardDate: {
    marginTop: 4,
    fontFamily: 'gilroy-bold',
    fontWeight: '900',
    fontSize: 12,
    color: "#253837",
  },
  yourActionCardBorder: {
    borderBottomWidth: 1,
    color: Colors.primaryGround900,
    marginTop: 22,
  },
  // Version Three
  versionThreeGifView: {
    height: 180,
    backgroundColor: Colors.warmNaturalType,
    borderRadius: 15,
  },
  GifText: {
    ...Typography.HeadingSmall,
    alignSelf: 'center',
    marginTop: 42,
    color: Colors.mainlyGreen,
  },
  dimensionText: {
    ...Typography.Headinglarge,
    alignSelf: 'center',
    marginTop: 17,
    color: Colors.black,
  },
  versionThreeTitle: {
    fontFamily: 'gilroy-bold',
    fontSize: 24,
    fontWeight: '800',
    color: '#22302F',
  },
  listHeaderComponent: {
    paddingHorizontal: 26,
  },
  versionThreeDes: {
    color: "#22302F",
    fontFamily: 'gilroy-medium',
    fontSize: 16,
    fontWeight: '500',
  },
  impactView: {
    width: 290,
    paddingHorizontal: 10,
    paddingTop: 5,
    borderRadius: 16,
  },
  moreInfo: {
    alignSelf: 'center',
    color: Colors.newGroundGreen,
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '700',
    borderRadius: 16,
  },
  dropdownIcon: {
    marginLeft: 10,
    color: Colors.lowContrastGround800,
  },
  moreInfoDes: {
    marginHorizontal: 16,
    ...Typography.Bodybold,
    marginTop: 10,
    color: Colors.lowContrastGround800,
  },
  actionName: {
    marginHorizontal: 16,
    ...Typography.Bodybold,
    marginVertical: 10,
    paddingTop: 10,
    color: Colors.newGroundGreen,
  },
  impactThemeText: {
    color: Colors.primaryGround900,
    ...Typography.Label,
    marginHorizontal: 13,
    textTransform: 'uppercase',
    marginTop: 18,
  },
  impactHorizontalBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#253837",
    marginHorizontal: 13,
    marginTop: 10,
  },
  impactHorizontalBorderOne: {
    borderBottomWidth: 1,
    borderBottomColor: "#253837",
    marginHorizontal: 13,
    marginTop: 12,
  },
  impactVerticalBorderOne: {
    borderBottomWidth: 1,
    borderBottomColor: "#253837",
    backgroundColor: "#253837",
    width: 1,
  },
  impactHorizontalBorderTwo: {
    borderBottomWidth: 1,
    borderBottomColor: "#253837",
    marginHorizontal: 13,
    marginBottom: 20,
  },
  impactHorizontalBorderVersionTwo: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.primaryGround900,
    marginHorizontal: 13,
    marginTop: 10,
  },
  impactUnitText: {
    ...Typography.XLImpactNumber,
    marginHorizontal: 13,
    color: Colors.newGroundGreen,
    marginTop: 13,
  },
  impectDes: {
    marginHorizontal: 13,
    color: Colors.primaryGround900,
    ...Typography.Bodyregular,
  },
  KnowText: {
    marginTop: 13,
    ...Typography.Label,
    color: Colors.newGroundGreen,
    marginHorizontal: 13,
  },
  BoxStyle: {
    width: '45%',
    height: '80%',
    margin: 20,
  },
  BoxStyle1_1: {
    width: '45%',
    height: '80%',
    margin: 5,
  },
  impact1_2: {
    fontSize: 34,
    fontFamily: "DelaGothicOne-Regular",
    lineHeight: 40,
    marginHorizontal: 13,
    alignSelf: 'center',
    color: Colors.newGroundGreen,
  },
  youImpact1_2: {
    fontSize: 34,
    fontFamily: "DelaGothicOne-Regular",
    lineHeight: 40,
    marginHorizontal: 13,
    width: '40%',
    textAlign: 'center',
    color: Colors.newGroundGreen,
  },
  impact1_3: {
    fontSize: 34,
    fontFamily: "DelaGothicOne-Regular",
    lineHeight: 40,
    marginHorizontal: 13,
    alignSelf: 'center',
    color: Colors.newGroundGreen,
  },
  smallTextTilte: {
    textAlign: 'center',
    paddingHorizontal: 5,
    color: Colors.primaryGround900,
    textTransform: 'none',
  },
  smallTextTilte1_1: {
    ...Typography.Bodybold,
    alignSelf: 'center',
    textAlign: 'center',
    width: '45%',
    paddingHorizontal: 10,
    color: Colors.newGroundGreen,
    textTransform: 'none',
  },
  sourceImpact: {
    flexDirection: 'row',
    marginVertical: 10,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  sourceImpactTitile: {
    ...Typography.Bodybold,
    marginHorizontal: 6,
    color: Colors.newGroundGreen,
    textTransform: 'none',
  },
  impactRowView: {
    height: 120,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  impactRowViewVersionThree: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 10,
  },
  impactRowView1_1: {
    flex: 1,
    flexDirection: 'row',
  },
  impactImg: {
    borderRadius: 20,
    marginLeft: 10,
    marginTop: 8,
    marginBottom: 10,
    height: 105,
    width: 100,
  },
  impactDes: {
    flex: 1,
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginTop: 8,
    marginHorizontal: 13,
  },
  versionThreeBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 23,
    marginBottom: 200,
  },
  arrow_impact: {
    height: 390,
    width: 20,
    marginTop: 30,
    justifyContent: 'center',
  },
});
export const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: Colors.newGroundGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 13,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.newGroundGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 13,
  },
  list_item: {
    color: 'white',
    paddingHorizontal: 13,
  },
  text: {
    ...Typography.Label,
    paddingHorizontal: 13,
    fontSize: 15,
    lineHeight: 19,
    color: Colors.newGroundGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});