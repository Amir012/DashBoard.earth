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
    color: Colors.primaryGround900,
    ...Typography.gilroysemi_24_line28,
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 32,
    textTransform: 'capitalize',
  },
  input: {
    borderWidth:1,
    borderRadius: 8,
    paddingLeft: 12,
    marginHorizontal: 23,
    marginTop: 40,
    borderColor:Colors.primaryGround900,
    opacity:0.7,
    color:Colors.primaryGround900,
    ...Typography.gilroy_medium2,
  },
  btn: {
    backgroundColor: Colors.primaryGround900,
    width: "81%",
    marginTop: 36,
    marginHorizontal: 26,
    marginBottom: 80,
    alignSelf: 'center',
    height: 45,

  },
  button_text:{
    color:Colors.white,
    ...Typography.giloryBold_15_line16,
    textTransform:"uppercase",
  },
  loadingBtn: {
    ...Typography.ButtonCopy,
    backgroundColor: Colors.primaryGround900,
    width: "81%",
    marginTop: 40,
    alignSelf: 'center',
    height: 45,
  },

  // Delete Query Screen
  queryTitle: {
    color: Colors.primaryGround900,
    ...Typography.gilroysemi_24_line28,
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 28,
    textTransform: 'capitalize',
  },
  queryDes: {
    marginHorizontal: 29,
    marginTop:3,
    textAlign:'center',
    color: Colors.primaryGround900,
    ...Typography.gilroy_semibold15_line20,
    marginBottom:23,
  },

  // Confirmation Screen
  confirmationMain: {
    flex: 1,
    backgroundColor: Colors.fff_white,
  },
  confirmationScroll: {
    flexGrow: 1,
    backgroundColor: Colors.fff_white,
  },
  confirmationTitle: {
    ...Typography.gilroysemi_24_line28,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    marginTop: 120,
    textAlign: 'center',
  },
  confirmationDes: {
    ...Typography.gilroy_semibold15_line20,
    marginHorizontal: 30,
    color: Colors.primaryGround900,
    marginTop: 2,
    textAlign: 'center',
  },
  img: {
    marginTop:43,
    alignSelf:'center',
    height: 236,
    width:"90%",
  },
  confirmationBtn: {
    alignSelf:"center",
    backgroundColor: Colors.primaryGround900,
    marginTop: 78,
    height:45,
    width:'81%'
  },
});
