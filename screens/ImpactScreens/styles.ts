import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  compostMain: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  compostScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  compostBackButton: {
    marginHorizontal: 26,
    marginTop: 52,
  },
  compostTitle: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    textAlign: 'center',
    color: Colors.primaryGround900,
  },
  compostDes: {
    ...Typography.Bodyregular,
    marginHorizontal: 26,
    marginTop: 20,
    textAlign: 'left',
    color: Colors.primaryGround900,
  },
  compostImg: {
    height: undefined,
    width: '87%',
    aspectRatio: 1.5,
    alignSelf: 'center',
    marginTop: 20,
  },
  compostInput: {
    marginTop: 40,
    marginHorizontal: 26,
  },
  compostMoreInfo: {
    ...Typography.hyperLinkSmall,
    color: Colors.techNotes,
    textDecorationLine: 'underline',
  },
  compostMoreInfoBtn: {
    // marginTop: 40,
    marginTop: 26,
    alignSelf: 'center',
  },
  compostBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.lightGreen,
    // marginTop: 109,
    marginTop: 52,
    marginBottom: 30,
  },
  compostInputOne: {
    marginHorizontal: 26,
    ...Typography.Bodyregular,
    marginTop: 13,
    height: 55,
  },
  modal: {
    borderRadius: 8,
    backgroundColor: Colors.faloralWhite,
    height: 600,
  },
  buttonSelection: {
    width:'100%',
    paddingLeft: 13,
    justifyContent: 'center',
    height: 45,
  },
  children: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
  },

  // Compost More Info
  moreInfoScroll: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
    marginBottom: 5,
    borderRadius: 16,
  },
  moreInfoCrossBtn: {
    alignSelf: 'flex-end',
    marginRight: 26,
    marginTop: 40,
  },
  moreInfoTitle: {
    marginTop: 30,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    ...Typography.HeadingMedium,
  },
  moreInfoDes: {
    marginHorizontal: 26,
    color: Colors.primaryGround900,
    ...Typography.Bodyregular,
    marginTop: 20,
  },
  moreInfoImg: {
    height: 171,
    width: '100%',
    marginHorizontal: 26,
  },
});
