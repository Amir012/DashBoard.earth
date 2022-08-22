import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from 'constants/Colors';
import Markdown from 'react-native-markdown-renderer';
import ArrowDown from 'assets/svg/arrow-down-white.svg';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';

export default function LearnMore({ onPressBack, Data }) {
  const language = useRecoilState(LanguageData);
  return (
    <View style={styles.container}>
      <Text style={styles.impact}>{LanguageTranslation('IMPACT', language[0])}</Text>
      <View style={styles.containerRadius}>
        <View style={styles.arrowDown}>
          <Text style={styles.title}>Details</Text>
          <TouchableOpacity style={styles.maybeLater} onPress={onPressBack}>
            <ArrowDown />
          </TouchableOpacity>
        </View>
        <Markdown style={mdStyles}>{Data?.richDescription ?? 'undefined'}</Markdown>
      </View>
    </View>
  );
}
const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: Colors.touchResponsiveItems,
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
    color: Colors.touchResponsiveItems,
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
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightGround400,
  },
  containerRadius: {
    padding: 26,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flex: 1,
    backgroundColor: Colors.secondary,
  },
  title: {
    color: Colors.white,
    fontSize: 14,
    textAlign: 'center',
    width: '85%',
    paddingLeft: 40,
    lineHeight: 16,
    textTransform: 'uppercase',
  },
  impact: {
    color: Colors.white,
    fontSize: 24,
    paddingLeft: 26,
    marginTop: 50,
    marginBottom: 20,
    lineHeight: 25,
    fontWeight: 'bold',
  },
  maybeLater: {
    alignSelf: 'center',
    paddingHorizontal: 15,
  },
  arrowDown: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
});
