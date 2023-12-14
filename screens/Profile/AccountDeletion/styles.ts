import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  // Account Delete Screen
  main: {
    flex: 1,
    backgroundColor:Colors.fff_white,
  },
  backBtn: {
    marginHorizontal: 10,
    marginTop: 42,
    justifyContent:'center',
    alignItems:'center',
    height:44,
    width:44,
  },
  title: {
    color: Colors.mainlyGreen,
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 18,
    textTransform: 'capitalize',
  },
  input: {
    marginHorizontal: 26,
    marginTop: 40,
  },
  btn: {
    backgroundColor: Colors.primaryGround900,
    width: "80%",
    marginTop: 40,
    marginHorizontal: 26,
    marginBottom: 80,
    alignSelf: 'center',
    height: 45,
  },
  button_text:{
    color:Colors.white,
    ...Typography.giloryBold_15_line16,
  },
  loadingBtn: {
    ...Typography.ButtonCopy,
    backgroundColor: Colors.lightGreen,
    width: 175,
    marginTop: 40,
    alignSelf: 'center',
    height: 26,
  },
  termText: {
    ...Typography.hyperLinkSmall,
    color: Colors.boldBlue,
    textDecorationLine: 'underline',
  },
  termBtn: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 22,
  },

  // Delete Query Screen
  queryTitle: {
    color: Colors.primaryGround900,
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 18,
    textTransform: 'capitalize',
  },
  queryDes: {
    marginHorizontal: 26,
    marginTop: 13,
    color: Colors.primaryGround900,
    ...Typography.Bodyregular,
  },

  // Confirmation Screen
  confirmationMain: {
    flex: 1,
    backgroundColor: Colors.boldBlue,
  },
  confirmationScroll: {
    flexGrow: 1,
    backgroundColor: Colors.boldBlue,
  },
  confirmationTitle: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    color: Colors.warmNaturalType,
    marginTop: 70,
    textAlign: 'center',
  },
  confirmationDes: {
    ...Typography.HeadingSmall,
    marginHorizontal: 26,
    color: Colors.warmNaturalType,
    marginTop: 20,
    textAlign: 'center',
  },
  img: {
    height: 443,
    alignSelf: 'center',
  },
  confirmationBtn: {
    ...Typography.ButtonCopy,
    backgroundColor: Colors.lightGreen,
    marginTop: 40,
    marginHorizontal: 26,
  },
});
