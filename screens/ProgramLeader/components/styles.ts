import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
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
});
