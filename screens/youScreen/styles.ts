import { Platform, StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  youScreenMain: {
    flex: 1,
    backgroundColor: Colors.warmNaturalType,
  },
  plusButton: {
    height: 30,
    width: 30,
    position: 'absolute',
    right: -6,
    bottom: 26,
  },
  backButton: {
    marginTop: Platform.OS === "ios" ? 10 : 30,
    padding:5
  },
  nameTitle: {
    ...Typography.HeadingMedium,
    color: Colors.black,
    alignSelf: 'center',
  },
  youScreenScroll: {
    flexGrow: 1,
    marginTop: 35,
    backgroundColor: Colors.warmNaturalType,
  },
  youScreenSettingBtn: {
    alignSelf: 'flex-end',
    marginHorizontal: 26,
  },
  youScreenUserName: {
    alignSelf: 'center',
    marginHorizontal: 26,
    marginTop: 22,
    marginBottom: 30,
    ...Typography.HeadingMedium,
  },
  youScreenBackImg: {
    width: '100%',
    height: 730,
    position: 'absolute',
    marginTop: 132,
  },
  youScreenUserProfile: {
    width: 90,
    height: 90,
    position: 'absolute',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -22,
    borderWidth: 3,
    borderColor: Colors.boldBlue,
  },
  youScreenNameView: {
    width: 90,
    height: 90,
    position: 'absolute',
    justifyContent: 'center',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -22,
    borderWidth: 3,
    borderColor: Colors.boldBlue,
    backgroundColor: Colors.contrastBlueNotForGround,
  },

  // Your Action
  yourActionMain: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.warmNeutralGround,
 
  },
  yourActionScroll: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
    // marginBottom: 22,
    paddingVertical:60
  },
  yourActionBtn: {
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
    marginBottom: 22,
  },
  youScreenTitle: {
    alignSelf: 'center',
    marginHorizontal: 26,
    marginTop: 7,
    ...Typography.HeadingMedium,
  },
  youScreenDes: {
    marginHorizontal: 26,
    marginTop: 12,
    ...Typography.Bodybold,
  },
  yourActionScrollOne: {
    flex: 1,
    backgroundColor: Colors.secondrySkyGround,
    marginBottom: 22,
  },
});
