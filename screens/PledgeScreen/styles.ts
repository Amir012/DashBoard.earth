import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  pledgeMain: {
    flex: 1,
    backgroundColor: Colors.secondrySkyGround,
  },
  pledgeScroll: {
    flexGrow: 1,
    backgroundColor: Colors.secondrySkyGround,
  },
  headerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 26,
  },
  headerRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  pledgeTitle: {
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 13,
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
  },
  pledgeImg: {
    height: 173,
    width: '45%',
    marginHorizontal: 26,
    resizeMode: 'cover',
    marginTop: 40,
    alignSelf: 'center',
  },
  pledgeHeading: {
    ...Typography.HeadingSmall,
    color: Colors.black,
    marginHorizontal: 26,
    marginTop: 40,
  },
  pledgeContainer: {
    marginHorizontal: 26,
    marginTop: 30,
    flexDirection: 'row',
  },
  pledgeDes: {
    ...Typography.Bodyregular,
    alignSelf:'center',
    marginLeft: 15,
    color: Colors.black,
  },
  pledgeBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    position: 'absolute',
    bottom: 52,
    width: '88%',
  },

  // Pledge Success Screen
  pledgeSuccessMain: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  pledgeSuccessScroll: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
  },
  thankyouText: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 40,
    textAlign: 'center',
  },
  pledgeSuccessImg: {
    height: 211,
    marginHorizontal: 26,
    marginTop: 40,
    alignSelf: 'center',
  },
});
