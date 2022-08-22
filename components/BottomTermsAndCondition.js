import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from 'constants/Colors';

export default function BottomTermsAndCondition({ onPressBack, textInput, onSubmit }) {
  return (
    <ScrollView style={styles.container}>
      <View style={{ margin: 40 }}>
        <Text style={styles.title}>{textInput?.localeStrings?.questionPrompt}</Text>
        <Text style={styles.description}>{textInput?.localeStrings?.richDescription}</Text>
        <TouchableOpacity onPress={onSubmit} style={styles.submit}>
          <Text style={styles.btnText}>AGREE AND SUBMIT</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.maybeLater} onPress={onPressBack}>
          <Text style={styles.btnText}>maybe later</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.boldGreenGround,
  },
  title: {
    color: Colors.warmNaturalType,
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '500',
  },
  description: {
    marginTop: 20,
    color: Colors.warmNaturalType,
    fontSize: 12,
  },
  submit: {
    backgroundColor: Colors.lightGreen,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 30,
    borderRadius: 30,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  maybeLater: {
    marginTop: 30,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    textTransform: 'uppercase',
    fontSize: 12,
    letterSpacing: 1,
    fontWeight: '500',
    color: Colors.warmNaturalType,
  },
});
