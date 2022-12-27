import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  ForgotLink: {
    color: Colors.tagText,
    marginTop: 20,
    marginHorizontal:15
  },
  underline: {
    ...Typography.hyperLink,
    textDecorationLine: 'underline',
    color: Colors.lowContrastGround800,
  },
});
