import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  // Form Download Screen
  formMainView: {
    flex: 1,
    backgroundColor:Colors.partner_tab_color_white,
  },
  formUserName: {
    ...Typography.HeadingMedium,
    color: Colors.mainlyGreen,
    marginTop: 14,
    marginHorizontal: 26,
    alignSelf: 'center',
  },
  formBackImg: {
    flex: 1,
    marginTop: 36,
    width: '100%',
    height: 730,
  },
  formUserProfile: {
    width: 90,
    height: 90,
    position: 'absolute',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: -25,
  },
  formHeader: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
  },
  formInner: {
    flex: 1,
    backgroundColor:Colors.partner_tab_color_white,
  },
  formTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
  },
  formButtonHeight: {
    ...Typography.ButtonCopy,
    backgroundColor: Colors.activeButtonColor,
    height: 36,
    width: 169,
    marginTop: 20,
  },
  formBorder: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: Colors.stepCheckboxInactiveBorder,
  },
  formButton: {
    marginHorizontal: 26,
    marginTop: 22,
    marginBottom: 80,
    backgroundColor: Colors.primaryGround900,
  },
});
