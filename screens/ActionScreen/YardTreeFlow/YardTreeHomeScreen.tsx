import React, { useState, useEffect } from 'react';
import { ScrollView, View, TouchableOpacity, Image } from 'react-native';
import Markdown from 'react-native-markdown-renderer';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import RegularText from 'components/RegularText';
import Button from 'components/Button';
import { images } from 'assets/images';
import { ActivityIndicator } from 'react-native-paper';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles, mdStyles } from '../styles';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import TitleText from 'components/TitleText';
import { useNavigation } from '@react-navigation/native';

const YardTreeHomeScreen: React.FC = () => {
  const language = useRecoilState(LanguageData);
  const navigation = useNavigation();

  return (
    <Screen style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Image source={images.backIcon} style={{ tintColor: Colors.mainlyGreen }} />
      </TouchableOpacity>
      {!true ? (
        <ActivityIndicator style={{ flex: 1 }} color={Colors.boldGreenGround} size="small" />
      ) : (
        <ScrollView style={styles.screen} contentContainerStyle={styles.screenWrapper}>
          <Image style={styles.treeImage} source={require('../../../assets/images/TreeLove.png')} />
          <RegularText style={styles.source}>
            {LanguageTranslation('Source', language[0])}
            <TouchableOpacity onPress={() => alert('In Progress...')}>
              <RegularText style={[styles.link, Typography.hyperLink]}>{'undefined'}</RegularText>
            </TouchableOpacity>
          </RegularText>
          <TitleText style={[styles.TreeTitle, Typography.HeadingSmall]}>
            {'Order a yard tree'}
          </TitleText>
          <Markdown style={mdStyles}>
            {
              'Sign up for free shade trees delivered straight to your door! Choose from over 30 different species suited to LA’s climate, and we will deliver 5-gallon sized trees to your home with stakes, ties, and fertilizer pellets. All you have to do is plant and care for them.'
            }
          </Markdown>
          <Button
            style={styles.button}
            labelStyle={styles.buttonLabel}
            type="primary"
            label={'Get Started'}
            onPress={() => navigation.navigate('YardRightTree')}
          />
        </ScrollView>
      )}
    </Screen>
  );
};

export default YardTreeHomeScreen;
