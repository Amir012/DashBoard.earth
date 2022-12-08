import Colors from 'constants/Colors';

export const Styles = ({ error }) => {
  return {
    ImageBackground: {
      justifyContent: 'flex-end',
      width: '100%',
      flex: 1,
      height: '45%',
    },
    dropdownIcon: {
      marginTop: 10,
      color: Colors.boldGreenGround,
    },
    buttons: {
      marginTop: 20,
      marginBottom: 20,
    },
    dropStyles: {
      borderColor: Colors.white,
      justifyContent: 'flex-end',
      color: Colors.white,
    },
    containerStyles: {
      height: '100%',
      alignSelf: 'center',
    },
    row: {
      flexDirection: 'row',
    },
    center: {
      justifyContent: 'center',
    },
    status: {
      alignSelf: 'center',
      borderRadius: 100,
      backgroundColor: Colors.white,
      width: 25,
      height: 25,
    },
    checkMark: {
      fontSize: 20,
      alignSelf: 'center',
      color: error ? '#9E3145' : Colors.loProGreen,
    },
    description: {
      marginLeft: 10,
    },
    submissionTitle: {
      color: Colors.white,
      fontSize: 14,
      fontWeight: '700',
    },
    submissionDescription: {
      marginTop: 10,
      color: 'white',
      fontSize: 14,
      fontWeight: '400',
    },
    submissionContainer: {
      flexDirection: 'column',
      backgroundColor: error ? '#9E3145' : Colors.boldGreenGround,
      width: 343,
      height: 74,
      borderRadius: 16,
      padding: 16,
    },
    text: {
      alignSelf: 'center',
      color: Colors.primaryGround900,
      fontWeight: '700',
    },
    button: {
      borderColor: Colors.boldGreenGround,
      padding: 8,
      width: 140,
      marginTop: 30,
      alignContent: 'center',
      marginLeft: 5,
      marginRight: 5,
      borderWidth: 1,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 20,
    },
    ButtonTitle: {
      marginTop: 20,
      backgroundColor: Colors.lightGreen,
    },
    keyboardSetting: {
      flex: 1,
      height: '100%',
      justifyContent: 'space-around',
      left: 0,
      position: 'absolute',
      top: 0,
      width: '100%',
    },
    scrollView: {
      padding: 10,
      marginTop: 30,
      flex: 1,
    },
    buttonTitle: {
      width: 180,
      marginBottom: 20,
      marginTop: 30,
      backgroundColor: Colors.lightGreen,
    },
    checkbox: {
      marginRight: 15,
      marginTop: 20,
    },
    checked: {
      marginRight: 25,
      marginTop: 10,
      marginBottom: 10,
      width: '100%',
      flexDirection: 'row',
    },
    subTitle: {
      marginVertical: 10,
      textAlign: 'center',
      color: Colors.primaryGround900,
      fontWeight: '700',
      fontSize: 20,
    },
    pageTitle: {
      marginBottom: -10,
      textAlign: 'center',
      color: Colors.primaryGround900,
      fontWeight: '700',
      fontSize: 20,
    },
    pageDescripton: {
      marginTop: 20,
      marginBottom: -10,
      textAlign: 'left',
      color: Colors.primaryGround900,
      fontWeight: '500',
      fontSize: 15,
    },
    questionPromptText: {
      marginTop: 20,
      marginBottom: -10,
      color: Colors.primaryGround900,
      fontWeight: '700',
      fontSize: 20,
    },
    headerTitle: {
      fontSize: 14,
      color: Colors.mainlyGreen,
    },
    subView: {
      width: '100%',
      backgroundColor: '#364C4B',
      position: 'absolute',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      height: '20%',
    },
    imageText: {
      fontWeight: 'bold',
      fontSize: 22,
      color: Colors.mediumEMphasis,
    },
    title: {
      fontWeight: 'bold',
      fontSize: 20,
      color: Colors.mediumEMphasis,
    },
    indicatorStyles: {
      backgroundColor: Colors.white,
      height: 1,
    },
    tabBarStyles: {
      fontWeight: '700',
      backgroundColor: Colors.secondary,
      fontSize: 20,
      color: Colors.mediumEMphasis,
    },
    labelStyles: {
      fontWeight: '700',
      backgroundColor: Colors.secondary,
      fontSize: 17,
      textTransform: 'capitalize',
      color: Colors.mediumEMphasis,
    },
    containerView: {
      padding: 16,
      backgroundColor: Colors.secondary,
      height: '65%',
    },
    container: {
      // marginTop: 40,
      padding: 15,
      // marginBottom: 10,
    },
    input: {
      height: 55,
    },
  };
};