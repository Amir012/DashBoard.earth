import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  settingButton: {
    alignItems: 'center',
    marginHorizontal: 26,
    flexDirection: 'row',
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 2,
  },
  settingButtonSubView: {
    flex: 1,
  },
  settingButtonTitle: {
    marginTop: 20,
    ...Typography.HeadingSmall,
    color: Colors.mainlyGreen,
  },
  settingButtonDes: {
    marginTop: 7,
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginBottom: 20,
    marginRight: 10,
  },
  border: {
    borderBottomWidth: 2,
    marginHorizontal: 26,
    marginTop: 26,
    borderBottomColor: Colors.lightBrume,
  },
});
