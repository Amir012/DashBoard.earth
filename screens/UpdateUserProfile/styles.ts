import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  thumbNail: {
    borderRadius: 80,
    height: 140,
    justifyContent: 'center',
    borderColor: Colors.boldBlue,
    borderWidth: 1,
    width: 140,
    backgroundColor: Colors.warmNeutralGround,
  },
  headerStyles: {
    fontSize: 20,
    color: Colors.black,
  },
  thumbNailContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 50,
    marginBottom: 50,
  },
  button: {
    margin: 10,
    backgroundColor: Colors.lightGreen,
  },
});
