import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import BackArrow from 'assets/svg/back-dark.svg';
import Colors from 'constants/Colors';
import { styles } from '../styles';
import { Checkbox } from 'react-native-paper';
import Input from 'components/Input';
import Button from 'components/Button';
import Markdown from 'react-native-markdown-renderer';
import Typography from 'constants/Typography';

const CommitCareScreen = ({commitToCareData, setVisible, onPressBack, onPress}) => {
  const [checked, setChecked] = useState(false);
  const [name, setName] = useState('');
  const handleSubmit = () => {
    onPress(commitToCareData);
    setVisible(false);
  };

  const handleDisabled = () => {
    let disabled = true;
    if(name !== '' && checked === true){
      disabled = false;
    }
    return disabled
  };

  return (
    <SafeAreaView style={styles.commitMain}>
      <ScrollView style={styles.commitScroll}>
        <TouchableOpacity onPress={() => {
        onPressBack(commitToCareData);
        setVisible(false)}}
        style={styles.commitBackButton}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.commitTitle}>{commitToCareData?.pageTitle}</Text>
        <View style={{margin:26}}>
          <Markdown style={mdStyles}>{commitToCareData?.question?.localeStrings?.richDescription ?? undefined}</Markdown>
        </View>
        <View style={styles.commitRowView}>
          <Checkbox.Android
            onPress={() => setChecked(!checked)}
            status={checked ? 'checked' : 'unchecked'}
            checkBoxColor={Colors.boldGreenGround}
            />
          <Text style={styles.commitAgreeText}>{commitToCareData?.question?.localeStrings?.label || "Yes, I agree to the terms of care."}</Text>
        </View>
        <Input
          label={'Type your name to sign'}
          inputStyle={styles.commitInput}
          value={name}
          onChangeText={setName}
          colorProp={Colors.black}
          autoCapitalize="none"
        />
      </ScrollView>
      <Button disabled={handleDisabled()} style={styles.commitButton} label={commitToCareData?.pageCta || 'Submit Order'} 
       onPress={handleSubmit} />
    </SafeAreaView>
  );
};

export const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading1: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading4: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading5: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.black,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  checkbox: {
    paddingBottom: 20,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.black,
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

export default CommitCareScreen;
