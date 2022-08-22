import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

export const styles = StyleSheet.create({
  // Default Congrats
  congratsMain: {
    flex: 1,
    marginTop: 25,
    backgroundColor: Colors.boldBlue,
  },
  congratsHeaderTitle: {
    marginTop: 45,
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
});
