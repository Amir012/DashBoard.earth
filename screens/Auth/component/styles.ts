import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  ForgotLink: {
    color: Colors.tagText,
    marginTop: 10,
    marginHorizontal:15
  },
  ForgotLink_Compost:{
    color:Colors.primaryGround900,
    marginTop:5,
    marginHorizontal:24,
    width:'30%',
  },
  compost_underline:{
    ...Typography.forget_passoword,
    color:Colors.primaryGround900,
    textDecorationLine: 'underline',
  },
  underline: {
    ...Typography.hyperLink,
    textDecorationLine: 'underline',
    color: Colors.primaryGround900,
  },
});
