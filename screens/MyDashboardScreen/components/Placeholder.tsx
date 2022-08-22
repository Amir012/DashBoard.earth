import React from 'react';
import { View, StyleSheet } from 'react-native';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';

interface Props {
  hint: string;
  title: string;
  message: string;
}

const Placeholder: React.FC<Props> = ({ hint, title, message }) => {
  return (
    <View style={styles.container}>
      <View style={styles.hintContainer}>
        <TitleText style={styles.hintText}>{hint || 'undefined'}</TitleText>
      </View>
      <TitleText style={styles.titleText}>{title || 'undefined'}</TitleText>
      <RegularText style={styles.regularText}>{message || 'undefined'}</RegularText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 26,
  },
  hintContainer: {
    marginTop: 25,
    width: '100%',
    alignItems: 'center',
    borderRadius: 30,
    paddingVertical: 10,
    backgroundColor: Colors.boldBlue,
  },
  hintText: {
    fontSize: 15,
    paddingHorizontal: 5,
    textAlign: 'center',
    color: Colors.warmNaturalType,
    textTransform: 'none',
  },
  titleText: {
    marginTop: 45,
    fontSize: 15,
    color: Colors.mainlyGreen,
  },
  regularText: {
    marginTop: 20,
    fontSize: 15,
    textAlign: 'center',
    color: Colors.mainlyGreen,
  },
});

export default Placeholder;
