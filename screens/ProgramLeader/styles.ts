import { Dimensions, StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({

  //new style
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '97%',
    marginTop: 20,
  },
  tab: {
    alignItems: 'center',
    width: '30%',
  },
  firstTab: {
    borderColor: Colors.dark,
  },
  iconContainer: {
    justifyContent: 'center',
    width: 78,
    height: 78,
    borderRadius: 100,
  },
  tabText: {
    width: '100%',
    marginTop: 12,
    color: Colors.primaryGround900,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  numbersText: {
    position: 'absolute',
    alignSelf: 'center',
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
    width: '100%',
    alignSelf: 'center',
    height: 186,
    marginBottom: 10,
    resizeMode: 'cover',
    borderRadius: 15,
    marginTop: 12,
  },
  source: {
    color: Colors.mainlyGreen,
    fontSize: 12,
    textAlign: 'right',
    flexDirection: 'row',
    lineHeight: 22,
    marginRight: 10,
  },
  link: {
    color: Colors.primaryGround900,
    textDecorationLine: 'underline',
    marginLeft: 5,
  },
  text: {
    color: Colors.boldBlue,
  },
  buttons: {
    borderColor: Colors.boldBlue,
    padding: 5,
    justifyContent: 'center',
    marginLeft: 10,
    width: '50%',
    marginRight: 5,
    borderWidth: 1,
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
    borderRadius: 20,
  },
  multiStepWrapper: {
    width: '100%',
    marginBottom: 10,
  },
  multiStepCountText: {
    marginBottom: 10,
  },
  settingModal: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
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
    textTransform: 'uppercase',
    ...Typography.LabelText,
    marginTop: 16,
  },
  actionTitle: {
    color: Colors.primaryGround900,
    marginTop: 16,
    ...Typography.OnboardingType,
    textTransform: 'capitalize',
  },




  //Program Leader Dashboard Screen
  dashboardMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  dashboardImg: {
    width: '101%',
    height: 500,
    marginTop: -4,
  },
  dashboardBackButton: {
    position: 'absolute',
    marginLeft: 26,
  },
  dashboardPositionView: {
    position: 'absolute',
    marginHorizontal: 26,
    marginTop: 46,
  },
  dashboardDescriptionText: {
    color: Colors.motivateToStart,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  dashboardTitleText: {
    color: Colors.warmNaturalType,
  },
  dashboardHeading: {
    color: Colors.primaryGround900,
    marginTop: 24,
    marginHorizontal: 26,
  },
  dashboardTabView: {
    marginTop: -240,
  },
  dashboardActivityTitle: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },

  // Leader Action Screen
  leaderContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  leaderbackImg: {
    height: 100,
    width: '100%',
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 0,
  },
  leaderActionRowView: {
    marginTop: 7,
    marginHorizontal: 26,
    flexDirection: 'row',
  },
  leaderResidentText: {
    width: '95%',
    ...Typography.SubHeader1,
    color: Colors.warmNaturalType,
    alignSelf: 'center',
    textAlign: 'center',
    paddingRight: '10%',
  },
  leaderBackButton: {
    marginTop: 52,
    marginHorizontal: 26,
    alignItems: 'flex-end',
  },
  leaderText: {
    borderRadius: 45,
    textTransform: 'uppercase',
    color: Colors.black,
  },
  leaderView: {
    height: 62,
    width: 62,
    borderRadius: 100,
    borderColor: Colors.tagText,
    backgroundColor: Colors.contrastBlueNotForGround,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaderTitle: {
    ...Typography.SubHeader2,
    color: Colors.bayBlue,
    marginTop: 73,
    marginHorizontal: 26,
  },
  leaderTitleOne: {
    ...Typography.SubHeader2,
    color: Colors.bayBlue,
    marginTop: 33,
    marginHorizontal: 26,
  },
  leaderSubTitle: {
    ...Typography.BodyText,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 16,
  },
  leaderSubTitleOne: {
    ...Typography.BodyText,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 16,
    marginBottom: 30,
  },
  input: {
    marginHorizontal: 26,
    marginTop: 13,
  },
  leaderRow: {
    marginHorizontal: 26,
    marginTop: 21,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leaderProfileImg: {
    width: 44,
    height: 44,
    borderRadius: 100,
  },
  leaderUserInfoContainer: {
    width: '76%',
    alignSelf: 'center',
  },
  leaderUserName: {
    color: Colors.primaryGround900,
    textTransform: 'capitalize',
  },
  leaderDescription: {
    color: Colors.primaryGround900,
    marginTop: 4,
  },
  leaderIndicator: {
    width: '88%',
    height: 200,
    position: 'absolute',
    marginHorizontal: 26,
    borderRadius: 16,
    marginTop: 26,
  },
  leaderImg: {
    width: '88%',
    height: undefined,
    aspectRatio: 0.7,
    marginHorizontal: 26,
    borderRadius: 16,
    marginTop: 24,
  },
  leaderDes: {
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    marginTop: 16,
  },
  leaderButtonView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 52,
    width: '70%',
    alignSelf: 'center',
  },
  leaderButtonViewOne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 52,
    width: '70%',
    alignSelf: 'center',
  },
  leaderLoadingState: {
    marginVertical: 52,
    paddingVertical: 20,
    width: '100%',
  },
  leaderBtnText: {
    color: Colors.primaryGround900,
    marginTop: 6,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  leaderApproveView: {
    width: '100%',
    backgroundColor: Colors.warmNeutralGround,
    position: 'absolute',
    bottom: 0,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
  },
  leaderApproveRowView: {
    marginHorizontal: 26,
    flexDirection: 'row',
    marginTop: 16,
  },
  leaderApproveHeading: {
    ...Typography.SubHeader1,
    color: Colors.primaryGround900,
    paddingHorizontal: 13,
    textAlign: 'center',
  },
  leaderApproveBtn: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 80,
    marginTop: 16,
  },
  leaderApproveReturnBtn: {
    ...Typography.BodyText,
    color: Colors.primaryGround900,
    marginTop: 18,
    marginBottom: 33,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  leaderRejectView: {
    width: '100%',
    backgroundColor: Colors.warmNeutralGround,
    position: 'absolute',
    bottom: 0,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
    // marginTop: 147,
  },
  leaderRejectImage: {
    width: '102%',
    height: 140,
    marginLeft: -10,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  leaderRejectRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 26,
    marginTop: 32
  },
  leaderRejectText: {
    ...Typography.SubHeader1,
    marginHorizontal: 9,
    color: Colors.warmNaturalType,
    textAlign: 'center'
  },
  leaderRejectInput: {
    backgroundColor: Colors.warmNeutralGround,
    marginHorizontal: 26,
    marginTop: 13,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.black,
    height: 123,
    textAlignVertical: 'top',
    paddingHorizontal: 16,
    ...Typography.Bodyregular
  },
  leaderRejectInputView: {
    marginVertical: 5,
    backgroundColor: Colors.warmNeutralGround,
    borderColor: Colors.black,
    height: 103,
    textAlignVertical: 'top',
    paddingHorizontal: 16,
    ...Typography.Bodyregular
  },
  leaderRejectBtn: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 60,
    marginTop: 24,
  },
  leaderRejectReturnBtn: {
    ...Typography.BodyText,
    color: Colors.primaryGround900,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },

  // Program Leader Action Screen
  leaderActionRowViewOne: {
    marginTop: 13,
    marginHorizontal: 26,
    flexDirection: 'row',
    position: 'absolute',
    top: 30,
  },
});

export const mdStyles = StyleSheet.create({
  heading1: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: Colors.mainlyGreen,
  },
  heading2: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  list_item: {
    color: 'white',
  },
  bullet_list: {
    marginVertical: 10
  },
  body: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
    marginHorizontal: 0
  },
});
