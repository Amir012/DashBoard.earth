import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  //Program Leader Dashboard Screen
  dashboardMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  dashboardStatusBar: {
    height: 40,
    backgroundColor: Colors.newGroundGreen,
  },
  dashboardImg: {
    width: '101%',
    height: 550,
    marginTop: -4,
  },
  dashboardBackButton: {
    position: 'absolute',
    marginLeft: 26,
    marginTop: 52,
  },
  dashboardPositionView: {
    position: 'absolute',
    marginHorizontal: 26,
    marginTop: 110,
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
    marginTop: -250,
  },
  dashboardActivityTitle: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },

  // Leader Action Screen
  leaderContainer: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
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
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },
  leaderSubTitle: {
    color: Colors.primaryGround900,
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
    marginTop: 26,
  },
  leaderDes: {
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    marginTop: 16,
  },
  leaderButtonView: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 52,
    // marginHorizontal: 72,
  },
  leaderBtnText: {
    color: Colors.primaryGround900,
    marginTop: 6,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
});
