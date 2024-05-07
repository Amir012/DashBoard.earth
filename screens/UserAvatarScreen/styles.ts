import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  back: {
    flex: 1,
  },
  edit: {
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    color: Colors.black,
  },
  change: {
    marginTop: 30,
    alignSelf: 'center',
    backgroundColor: Colors.primaryGround900,
    width: 200,
  },
  divider: {
    marginTop: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.boldBlue,
    margin: 14,
  },
  editContainer: {
    marginLeft: 30,
    flex: 2,
  },
  profile: {
    width: 120,
    height: 120,
    borderRadius: 120 / 2,
    borderWidth: 3,
    borderColor: Colors.boldBlue,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.contrastBlueNotForGround,
  },
  header: {
    padding: 16,
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: 40,
  },
  displayName: {
    marginTop: 20,
    alignSelf: 'center',
    fontWeight: 'bold',
    color: Colors.black,
    fontSize: 20,
  },
});
