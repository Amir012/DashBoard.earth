import { StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

export const styles = StyleSheet.create({
  // Path Discover Screen
  main: {
    flex: 1,
    backgroundColor: Colors.waterGreen,

  },
  background: {
    height: 128,
    width: '100%',
    backgroundColor: Colors.activeButtonColor,
  },

  // Path Preview Screen 
  previewMain: {
    flex: 1,
    paddingTop: 35,
    backgroundColor: Colors.boldBlue
  },
  previewScroll: {
    flexGrow: 1,
    backgroundColor: Colors.warmNeutralGround
  },
  previewHeaderImage: {
    height: 220,
    width: '100%',
    position: 'absolute',
    marginTop: -40
  },
  previewHeaderImageOne: {
    height: 230,
    width: '100%',
    position: 'absolute',
    marginTop: -10
  },
  previewBackButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    marginHorizontal: 26
  },
  trackTitleText: {
    ...Typography.Headinglarge,
    color: Colors.warmNaturalType,
    marginHorizontal: 26,
    marginTop: 24
  },
  partnerTitleText: {
    ...Typography.SubHeader2,
    marginHorizontal: 26,
    color: Colors.motivateToStart,
    marginTop: 10
  },
  trackImage: {
    height: 280,
    width: '100%',
  },
  trackImageOne: {
    height: 310,
    width: '100%',
  },
  previewDescription: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    marginTop: 41
  },
  previewBtn: {
    marginHorizontal: 26,
    backgroundColor: Colors.activeButtonColor,
    marginVertical: 33,
    borderRadius: 44,
    height: 44
  }
});

export const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    color: Colors.mainlyGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    marginHorizontal: 26
  },
  heading1: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    color: Colors.mainlyGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    marginHorizontal: 26
  },
  checkbox: {
    paddingBottom: 20,
    marginHorizontal: 26
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.mainlyGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    marginHorizontal: 26
  },
  list_item: {
    color: 'white',
    marginHorizontal: 26
  },
  text: {
    ...Typography.Bodyregular,
    color: Colors.mainlyGreen,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
    marginHorizontal: 26
  },
});