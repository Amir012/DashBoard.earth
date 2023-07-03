import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  resubmitContainer: {
    flex: 1,
    backgroundColor: Colors.secondrySkyGround,
  },
  resubmitScroll: {
    flexGrow: 1,
    marginTop: 35,
    backgroundColor: Colors.secondrySkyGround,
    paddingHorizontal: 26,
  },
  resubmitBackIcon: {
    marginTop: 13,
  },
  resubmitTitle: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    textAlign: 'center',
    marginTop: 13,
  },
  resubmitDes: {
    ...Typography.Bodyregular,
    color: Colors.black,
    textAlign: 'left',
    marginTop: 13,
  },
  resubmitImg: {
    height: 400,
    width: '100%',
    marginTop: 26,
  },
  resubmitBtn: {
    backgroundColor: Colors.lightGreen,
    marginTop: 60,
  },
  resubmitBtnText: {
    ...Typography.ButtonCopy,
  },
  resubmitValidationBtn: {
    marginTop: 16,
    alignSelf: 'center',
  },
  resubmitValidationBtnText: {
    ...Typography.hyperLinkSmall,
    color: Colors.black,
    textDecorationLine: 'underline',
  },
  actionNeededImg: {
    height: 225,
    width: '100%',
    marginTop: 40,
  },
  actionNeededDes2: {
    ...Typography.Bodyregular,
    color: Colors.black,
    textAlign: 'left',
    marginTop: 40,
  },
  actionNeededBtn: {
    backgroundColor: Colors.lightGreen,
    marginTop: 140,
  },
  successContainer: {
    flex: 1,
    backgroundColor: Colors.boldBlue,
  },
  successScroll: {
    flexGrow: 1,
    backgroundColor: Colors.boldBlue,
    paddingHorizontal: 26,
  },
  successTitle: {
    color: Colors.warmNaturalType,
    ...Typography.Headinglarge,
    textAlign: 'center',
    marginTop: 10,
  },
  successDes: {
    color: Colors.warmNaturalType,
    ...Typography.Bodyregular,
    textAlign: 'left',
    marginTop: 20,
  },
  successImg: {
    height: 447,
    width: '100%',
  },
  successBtn: {
    marginTop: 20,
    backgroundColor: Colors.lightGreen,
  },

  // Update User Location Style
  updateLocationContainer: {
    paddingTop: 15,
    flex: 1,
    backgroundColor: Colors.secondrySkyGround,
  },
  updateLocationBackIcon: {
    marginTop: 16,
  },
  updateLocationHeaderTitle: {
    ...Typography.HeadingSmall,
    marginTop: 10,
    textAlign: 'center',
    color: Colors.darkGray,
  },
  updateLocationImg: {
    marginTop: 32,
    height: 241,
  },
  updateLocationInfoText: {
    textAlign: 'left',
    marginTop: 20,
    color: Colors.darkGray,
  },
  updateLocationInputApt: {
    width: '58%',
    height: 56,
  },
  updateLocationInputZip: {
    height: 56,
    width: '37%',
  },
  updateLocationRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  updateLocationScreen: {
    flex: 1,
  },
  updateLocationScrollView: {
    paddingHorizontal: 28,
    flex: 1,
  },
  updateLocationButton: {
    marginVertical: 52,
    backgroundColor: Colors.activeButtonColor,
  },

  // Photo Upload Screen

  photoUploadContainer: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  photoUploadIndicator: {
    height: 500,
    width: '100%',
  },
  photoUploadImageView: {
    width: '100%',
    height: 500,
    justifyContent: 'center',
    borderRadius: 10,
    marginTop: 90,
  },
  photoUploadImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  photoUploadStayTune: {
    position: 'absolute',
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: Colors.white,
    marginHorizontal: 50,
    zIndex: 1,
    alignSelf: 'center',
  },
  photoUploadTitle: {
    padding: 20,
    color: Colors.black,
    alignSelf: 'center',
    fontSize: 21,
    lineHeight: 23,
  },
  photoUploadButton: {
    margin: 26,
    backgroundColor: Colors.lightGreen,
    alignSelf: 'center',
  },
  photoUploadLoadingBtn: {
    margin: 26,
    backgroundColor: Colors.lightGreen,
  },

  // Photo Location Update

  photoLocationContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  photoLocationIndicator: {
    height: 500,
    width: '100%',
  },
  photoLocationImageView: {
    width: '100%',
    height: '90%',
    justifyContent: 'center',
    borderRadius: 10,
  },
  photoLocationImage: {
    width: '100%',
    height: '90%',
    resizeMode: 'cover',
  },
  photoLocationImageViewForLoading: {
    width: '100%',
    height: '90%',
    backgroundColor:Colors.warmNeutralGround,
    justifyContent: 'center',
    borderRadius: 10,
  },
  photoLocationImageForLoading: {
    width: '100%',
    position: 'absolute',
    resizeMode: 'cover',
  },
  photoLocationButton: {
    position: 'absolute',
    bottom: 42,
    width: '90%',
    backgroundColor: Colors.lightGreen,
    alignSelf: 'center',
  },
  photoLocationLoadingBtn: {
    justifyContent: 'center',
    height: 44,
    borderRadius: 44,
    position: 'absolute',
    bottom: 42,
    alignSelf: 'center',
    width: '90%',
    margin: 26,
    backgroundColor: Colors.lightGreen,
  },
  photoLocationTitle: {
    ...Typography.HeadingSmall,
    color: Colors.primaryGround900,
    textAlign: 'center',
    marginHorizontal: 62,
    marginTop: 36,
  },
  photoLocationApprovelBtn: {
    width: 169,
    alignSelf: 'center',
    marginTop: 26,
    backgroundColor: Colors.lightGreen,
  },
  // Back ButtonCopy
  backButton: {
    marginHorizontal: 10,
    alignSelf: 'flex-start',
    marginTop: 32,
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center'
  },
});

export const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'none',
    color: Colors.lightGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading1: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'none',
    color: Colors.lightGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.lightGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: 'white',
  },
  text: {
    fontSize: 15,
    lineHeight: 19,
    color: Colors.white,
    paddingHorizontal: 15,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});
