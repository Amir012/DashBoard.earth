import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  programMain: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  programContainer: {
    flex: 1,
    paddingHorizontal: 26,
    backgroundColor: Colors.waterGreen,
    paddingTop: 10,
  },
  programHeaderTitle: {
    marginTop: 26,
    color: Colors.primaryGround900,
    paddingLeft: 26,
  },
  programBackButton: {
    paddingLeft: 26,
    marginTop: 26,
  },
  indicator: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
  },
  mainContainer: {
    flex: 1,
    paddingVertical: 40,
    backgroundColor: Colors.secondrySkyGround,
  },
  header: {
    marginTop: 42,
    marginBottom: 12,
    color: Colors.primaryGround900,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 26,
    backgroundColor: Colors.secondrySkyGround,
    paddingTop: 26,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'flex-start',
  },
  headerTitle: {
    marginTop: 16,
    color: Colors.primaryGround900,
    alignSelf: 'center',
  },
  header: {
    marginTop: 42,
    marginBottom: 4,
    color: Colors.primaryGround900,
  },
  btn: {
    marginTop: 16,
    marginBottom: 26,
    backgroundColor: Colors.activeButtonColor,
    color: Colors.primaryGround900,
    alignSelf: 'center',
  },
  testButton: {
    marginTop: 16,
    backgroundColor: Colors.activeButtonColor,
    color: Colors.primaryGround900,
    alignSelf: 'center',
  },
  testButtonOne: {
    marginVertical: 16,
    backgroundColor: Colors.activeButtonColor,
    color: Colors.primaryGround900,
    alignSelf: 'center',
  },
  backButton: {
    paddingLeft: 26,
    marginTop: 13,
  },

  // Program Congrats
  congratsMain: {
    flex: 1,
    marginTop: 25,
    justifyContent:'space-around',
    backgroundColor: Colors.boldBlue,
  },
  congratsHeaderTitle: {
    marginTop: 70,
    color: Colors.warmNaturalType,
    textAlign: 'center',
  },
  congratsDescription: {
    color: Colors.warmNaturalType,
    paddingHorizontal: 26,
    marginTop: 20,
  },
  congratsImage: {
    height: 450,
    width: '100%',
    marginTop: 26,
  },
  congratsBtn: {
    backgroundColor: Colors.activeButtonColor,
    marginTop: 40,
    marginHorizontal: 29,
    marginBottom: 62,
    alignSelf: 'center',
  },

  // Program Screen Modal
  modalContainer: {
    marginHorizontal: 26,
    backgroundColor: Colors.warmNeutralGround,
    borderTopLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  modalTitle: {
    paddingLeft: 26,
    paddingRight: 6,
    paddingTop: 26,
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  modalBtn: {
    marginHorizontal: 13,
    backgroundColor: Colors.lightGreen,
    marginTop: 15,
    marginBottom: 30,
  },
});
