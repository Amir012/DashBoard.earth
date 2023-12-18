import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  settingButton: {
    alignItems: 'center',
    marginHorizontal: 26,
    paddingBottom:10,
    flexDirection: 'row',
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 2,
  },
  settingButtonSubView: {
    flex: 1,
  },
  settingButtonTitle: {
    marginTop: 35,
    ...Typography.gilroyhavey_20_line22,
    color: Colors.mainlyGreen,
  },
  settingButtonDes: {
    marginTop: 7,
    ...Typography.gilorymedium_15_line_17,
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

  // Custom Language Button
  languageBtnView: {
    marginHorizontal: 26,
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 2,
  },
  languageBtnTitle: {
    ...Typography.gilroyhavey_24_line28,
    marginTop: 20,
    color: Colors.primaryGround900,
  },
  flexDirection: {
    marginTop: 15,
    width: 169,
    height: 35,
    alignItems: 'center',
    backgroundColor: Colors.lightGreen,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexDirectionOne: {
    marginTop: 15,
    width: 169,
    height: 35,
    alignItems: 'center',
    backgroundColor: Colors.lightGreen,
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  languageTitle: {
    ...Typography.Label,
    textTransform: 'uppercase',
    marginLeft: 13,
    color: Colors.lowContrastGround800,
    alignSelf: 'center',
  },


  // Custom Notification Preference Button 
  notificationBtn: {
    backgroundColor: Colors.lightGreen,
    width: 169,
    height: 35,
    marginTop:15,
    marginBottom: 30,
  },
  notificationBtn_text:{
    ...Typography.gilroyhavey_15_line16,
    color:Colors.primaryGround900,
  },
  popUpModal: {
    marginTop: 7,
    backgroundColor: Colors.warmNaturalType,
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  popupTitle: {
    marginLeft: 26,
    marginRight: 13,
    marginTop: 22,
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  popupBorder: {
    borderWidth: 1,
    borderColor: Colors.lightBrume,
    marginTop: 26,
  },
  popupRowView: {
    width: '100%',
    flexDirection: 'row',
    borderBottomRightRadius: 25,
  },
  popupViewOne: {
    alignSelf: 'center',
    width: '50%',
    backgroundColor: Colors.waterGreen,
    paddingVertical: 19,
  },
  popupView: {
    alignSelf: 'center',
    width: '49.5%',
    backgroundColor: Colors.lightGreen,
    paddingVertical: 19,
    borderBottomRightRadius: 25,
  },
  popupBtnText: {
    color: Colors.primaryGround900,
    ...Typography.ButtonCopy,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  popupVerticalBorder: {
    borderWidth: 1,
    borderColor: Colors.lightGround400,
  },
  notificationBtnView: {
    marginHorizontal: 26,
    borderBottomColor: Colors.lightBrume,
    borderBottomWidth: 2,
  },
});
