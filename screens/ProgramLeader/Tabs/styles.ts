import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  // Program Member Tab
  memberMain: {
    marginTop: 82,
  },
  memberLeaderText: {
    borderRadius: 45,
    textTransform: 'uppercase',
    color: Colors.black,
  },
  memberLeaderView: {
    height: 62,
    width: 62,
    borderRadius: 100,
    marginVertical: 17,
    borderColor: Colors.tagText,
    backgroundColor: Colors.contrastBlueNotForGround,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberHeading: {
    color: Colors.primaryGround900,
    marginTop: 24,
    marginHorizontal: 26,
    marginBottom: 12,
  },
  memberContainer: {
    marginHorizontal: 26,
    flexDirection: 'row',
    marginVertical: 12,
    backgroundColor: Colors.waterGreen,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 13,
  },
  memberImg: {
    height: 62,
    width: 62,
    borderRadius: 100,
    marginVertical: 17,
  },
  memberUserInfoContainer: {
    width: '78%',
  },
  memberUsername: {
    color: Colors.primaryGround900,
  },
  memberEmptyText: {
    color: Colors.primaryGround900,
    paddingVertical: 16,
  },
  memberJoinText: {
    color: Colors.boldBlue,
    marginTop: 2,
  },

  // Verify Tab
  verifyContainer: {
    backgroundColor: Colors.waterGreen,
    marginVertical: 12,
    borderRadius: 10,
    marginHorizontal: 26,
  },
  verifyLeaderView: {
    height: 62,
    width: 62,
    borderRadius: 100,
    borderColor: Colors.tagText,
    backgroundColor: Colors.contrastBlueNotForGround,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyImg: {
    width: '100%',
    height: 106,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  verifyRow: {
    margin: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  verifyProfileImg: {
    width: 62,
    height: 62,
    borderRadius: 100,
  },
  verifyUserInfoContainer: {
    width: '76%',
    alignSelf: 'center',
  },
  verifyUserName: {
    color: Colors.primaryGround900,
    textTransform: 'capitalize',
  },
  verifyEmptyText: {
    color: Colors.primaryGround900,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  verifyDescription: {
    color: Colors.primaryGround900,
    marginTop: 4,
  },
  verifyDueDateText: {
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.error,
    marginBottom: 18,
    textTransform: 'uppercase',
  },
  verifyHeading: {
    color: Colors.primaryGround900,
    marginTop: 24,
    marginHorizontal: 26,
  },
  verifySubHeading: {
    color: Colors.boldBlue,
    marginHorizontal: 26,
    marginTop: 8,
    marginBottom: 12,
    textTransform: 'uppercase',
  },

  // Progress Tab
  progressHeading: {
    color: Colors.primaryGround900,
    marginTop: 24,
    marginHorizontal: 26,
    marginBottom: 12,
  },
  progressContainer: {
    marginHorizontal: 26,
    flexDirection: 'row',
    marginVertical: 12,
    backgroundColor: Colors.newGroundGreen,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 13,
    paddingVertical: 26,
  },
  progressUserInfoContainer: {
    width: '78%',
  },
  progressUserName: {
    color: Colors.warmNaturalType,
  },
  progressDes: {
    color: Colors.warmNaturalType,
    marginTop: 6,
  },
  progressJoinText: {
    color: Colors.warmNaturalType,
    marginTop: 10,
  },
});
