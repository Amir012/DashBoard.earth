import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  // Program Action Card Style
  actionCardContainer: {
    backgroundColor: Colors.boldBlue,
    marginBottom: 22,
    borderRadius: 16,
  },
  actionCardSubContainer: {
    borderRadius: 13,
    backgroundColor: Colors.warmNeutralGround,
  },
  actionCardTitle: {
    color: Colors.black,
    paddingHorizontal: 26,
    paddingTop: 22,
  },
  actionCardSubTitleText: {
    textTransform: 'uppercase',
    color: Colors.techNotes,
    marginTop: 3,
    paddingHorizontal: 26,
  },
  actionCardDescriptionText: {
    marginTop: 12,
    color: Colors.primaryGround900,
    paddingBottom: 22,
    paddingHorizontal: 26,
  },
  actionCardBtn: {
    backgroundColor: Colors.lightGreen,
    marginVertical: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 40,
    borderRadius: 44,
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 2,
    elevation: 2,
  },
  actionCardBtnText: {
    textTransform: 'uppercase',
    color: Colors.secondary,
    paddingVertical: 7,
    textAlign: 'center',
  },
  actionCardImage: {
    height: 170,
    width: '100%',
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },

  // Program Action Empty Card
  emptyCardImage: {
    height: 106,
    width: '100%',
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  },

  // Program Detail Screen
  detailContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  detailButton: {
    backgroundColor: Colors.lightGreen,
  },
  detailButtonContainer: {
    height: 44,
    marginVertical: 20,
    backgroundColor: Colors.lightGreen,
    justifyContent: 'center',
    borderRadius: 20,
  },
  detailHeader: {
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    marginTop: 52,
    alignSelf: 'flex-start',
  },
  detailHeaderTitle: {
    ...Typography.HeadingMedium,
    textAlign: 'center',
    marginTop: 13,
    marginHorizontal: 26,
  },
  detailModalContant: {
    flexGrow: 1,
    backgroundColor: Colors.waterGreen,
    marginBottom: 40,
    marginLeft: 22,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    paddingHorizontal: 26,
  },
  detailSubTitle: {
    textTransform: 'uppercase',
    color: Colors.mainlyGreen,
    paddingVertical: 16,
    textAlign: 'center',
    marginHorizontal: 26,
  },
  detailImage: {
    height: 170,
    width: '100%',
    borderRadius: 16,
    marginTop: 20,
    marginBottom: 40,
  },
  // Program Detail Modal
  modalContainer: {
    marginHorizontal: 26,
    backgroundColor: Colors.warmNeutralGround,
    borderTopLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  modalTitle: {
    paddingLeft: 26,
    paddingRight: 6,
    paddingTop: 26,
    ...Typography.Bodyregular,
    color: Colors.black,
  },
  modalBtn: {
    marginHorizontal: 13,
    backgroundColor: Colors.lightGreen,
    marginTop: 15,
    marginBottom: 30,
  },
});

export const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    color: Colors.mainlyGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading1: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    color: Colors.mainlyGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  checkbox: {
    paddingBottom: 20,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.mainlyGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  list_item: {
    color: 'white',
  },
  text: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});
