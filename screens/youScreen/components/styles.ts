import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  backButtonRowView: {
    flexDirection: 'row',
    marginHorizontal: 26,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  noProgramImage: {
    height: 209,
    alignSelf: 'center',
    marginHorizontal: 26,
    marginTop: 26,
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

  // Version Two Card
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
  yourActionCardTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  yourActionCardDes: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginTop: 12,
  },
  yourActionCardDate: {
    marginTop: 9,
    ...Typography.Timestamp,
    color: Colors.primaryGround900,
  },
  yourActionCardBorder: {
    borderBottomWidth: 1,
    color: Colors.primaryGround900,
    marginTop: 22,
  },

  // Version Three
  versionThreeGifView: {
    height: 180,
    marginHorizontal: 26,
    backgroundColor: Colors.warmNaturalType,
    marginTop: 13,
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
    ...Typography.HeadingSmall,
    color: Colors.mainlyGreen,
    marginHorizontal: 26,
    marginTop: 20,
  },
  versionThreeDes: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginTop: 20,
    marginHorizontal: 26,
  },
  impactView: {
    width: 350,
    marginHorizontal: 26,
    marginTop: 40,
    backgroundColor: Colors.waterGreen,
    borderRadius: 16,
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
    borderBottomColor: Colors.primaryGround900,
    marginHorizontal: 13,
    marginTop: 10,
  },
  impactHorizontalBorderOne: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.primaryGround900,
    marginHorizontal: 13,
    marginTop: 15,
  },
  impactHorizontalBorderTwo: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.primaryGround900,
    marginHorizontal: 13,
    marginBottom: 45,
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
  impactRowView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  impactImg: {
    borderRadius: 20,
    marginLeft: 10,
    marginBottom: 10,
    height: 98,
    width: 100,
  },
  impactDes: {
    flex: 1,
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginHorizontal: 13,
  },
  versionThreeBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    marginTop: 23,
    marginBottom: 200,
  },
});
