import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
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
    height: 85,
    width: '100%',
    backgroundColor: Colors.warmNeutralGround,
  },
  leaderActionRowView: {
    marginTop: 13,
    marginHorizontal: 26,
    flexDirection: 'row',
    position: 'absolute',
    top: 40,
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
    marginTop: 23,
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
    height: 200,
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
    marginTop: 147,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 52,
    width: '70%',
    alignSelf: 'center',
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
    // marginTop: 147,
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
});
