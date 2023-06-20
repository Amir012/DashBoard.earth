import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  indicator: {
    position: 'absolute',
    alignSelf: 'center',
    marginVertical: 20,
  },
  mainContainer: {
    backgroundColor: Colors.newGroundGreen,
  },
  labelStyles: {
    color: Colors.lowContrastGround800,
  },
  StatusBar: {
    height: 40,
  },
  img: {
    width: '100%',
    height: 204,
  },
  imgOne: {
    width: '100%',
    height: 230,
  },
  backButton: {
    position: 'absolute',
    justifyContent:'center',
    alignItems:'center',
    height:44,
    width:44,
  },
  ItemTitle: {
    flex: 3,
  },
  image: {
    height: 80,
    width: 80,
    borderRadius: 80 / 2,
  },
  animatedImage: {
    width: 64,
    height: 64,
    borderRadius: 100,
    alignSelf: 'flex-start',
    resizeMode: 'cover',
  },
  dataText: {
    color: Colors.warmNaturalType,
    marginVertical: 26,
  },
  imageContainer: {
    marginEnd: 26,
    flex: 1,
  },
  button: {
    borderStyle: 'solid',
    borderWidth: 1,
    backgroundColor: Colors.touchResponsiveItems,
  },
  ItemText: {
    color: Colors.touchResponsiveItems,
  },
  projectTitle: {
    marginTop: 25,
    paddingHorizontal: 26,
    textTransform: 'capitalize',
    color: Colors.primaryGround900,
  },
  projectDes: {
    marginTop: 15,
    paddingHorizontal: 26,
    color: Colors.primaryGround900,
  },
  description: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.white,
  },
  positionView: {
    position: 'absolute',
    marginHorizontal: 26,
    marginTop: 74,
  },
  descriptionText: {
    color: Colors.lightGreen,
    marginTop: 10,
    textTransform: 'uppercase',
  },
  titleText: {
    color: Colors.warmNaturalType,
  },
  subText: {
    lineHeight: 24,
    marginTop: 10,
    fontSize: 16,
    color: Colors.white,
    textTransform: 'lowercase',
  },
  items: {
    marginTop: 26,
    justifyContent: 'space-between',
    flex: 1,
    flexDirection: 'row',
  },
  title: {
    fontWeight: '600',
    fontSize: 24,
    color: Colors.white,
  },
  titleHeight: {
    flex: 1,
  },
  containerView: {
    backgroundColor: Colors.warmNeutralGround,
    flex: 1,
  },
  ImageBackground: {
    justifyContent: 'flex-end',
    width: '100%',
    flex: 1,
    height: '30%',
  },
  bottomSheet: {
    height: '100%',
    paddingTop: 15,
    paddingHorizontal: 30,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    backgroundColor: Colors.secondary,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageIndicator: {
    position: 'absolute',
    justifyContent: 'center',
    marginHorizontal: 26,
  },
  indicatorView: {
    position: 'absolute',
    marginHorizontal: 26,
    marginTop: -40,
    justifyContent: 'center',
  },
  adminView: {
    width: '100%',
    marginTop: 56,
    backgroundColor: Colors.waterGreen,
  },
  leaderText: {
    color: Colors.primaryGround900,
    paddingHorizontal: 36,
  },
  leaderDes: {
    color: Colors.primaryGround900,
    paddingHorizontal: 36,
    marginTop: 8,
    marginBottom: 20,
  },
  leaderProfileView: {},
  leaderImg: {
    width: 95,
    height: 91,
    borderRadius: 100,
    marginLeft: 12,
    marginTop: 17,
  },
  btn: {
    backgroundColor: Colors.activeButtonColor,
    marginHorizontal: 36,
    marginVertical: 20,
  },
  heading: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },
  subHeading: {
    color: Colors.boldBlue,
    marginHorizontal: 26,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  subHeadingOne: {
    color: Colors.boldBlue,
    marginHorizontal: 26,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 26,
    marginTop: 20,
  },
  infoView: {
    width: 100,
    marginLeft: 13,
    marginTop: 22,
  },
  infoNumbers: {
    color: Colors.boldBlue,
    textAlign: 'center',
  },
  infoDetail: {
    color: Colors.primaryGround900,
    textAlign: 'center',
    marginTop: 4,
    textTransform: 'uppercase',
  },

  RecurringContainer: {
    marginBottom: 25,
    marginTop: 25,
    marginRight: 16,
    marginLeft: 13,
    width: 273,
    borderRadius: 9,
  },
  RecurringsubContainer: {
    height: 325,
    flexDirection: 'row',
    backgroundColor: Colors.warmNeutralGround,
    borderRadius: 9,
  },
  RecurringImageBackground: {
    width: '100%',
    height: 143,
  },
  RecurringTitle: {
    color: Colors.black,
    marginBottom: 12,
    textTransform: 'none',
  },
  headerTitle: {
    color: Colors.black,
    fontSize: 12,
    marginBottom: 5,
    textTransform: 'none',
  },
  RecurringHeaderDate: {
    fontSize: 30,
    fontFamily: 'gilroy-bold',
    color: Colors.black,
    textTransform: 'uppercase',
  },
  RecurringDescription: {
    color: Colors.black,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 13,
  },

  // Leader card style
  leaderTextTitle: {
    borderRadius: 45,
    textTransform: 'uppercase',
    color: Colors.black,
  },
  leaderProfile: {
    marginBottom: 22,
    borderRadius: 15,
    marginHorizontal: 36,
    backgroundColor: Colors.boldBlue,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leaderImage: {
    width: 90,
    height: 90,
    borderRadius: 100,
    marginLeft: 12,
    marginVertical: 17,
  },
  leaderView: {
    width: 90,
    height: 90,
    borderWidth: 2,
    borderColor: Colors.tagText,
    backgroundColor: Colors.contrastBlueNotForGround,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 45,
    marginLeft: 12,
    marginVertical: 17,
  },
  leaderContact: {
    color: Colors.lightGreen,
    textDecorationLine: 'underline',
    marginTop: 10,
    marginBottom: 26,
  },
});
