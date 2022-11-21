import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';
import Colors from 'constants/Colors';
import Cross from 'assets/svg/cross.svg';
import CircleLanguage from 'assets/svg/CircleLanguage.svg';
import EnglishFlag from 'assets/svg/english.svg';
import SpenishFlag from 'assets/svg/spenish.svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import Typography from 'constants/Typography';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { LoggedInUserEmail, LoggedInUserId } from 'services/state';
import { useRecoilValue } from 'recoil';

export default function SelectLanguageModal({ Navigation, Visibility, onPressBack }) {
  const [language, setLanguage] = useState('');
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const { Segment } = useSegment();

  useEffect(() => {
    (async () => {
      const localStoreLanguage = await AsyncStorage.getItem('Language');
      if (localStoreLanguage) {
        setLanguage(localStoreLanguage);
      } else {
        const { locale } = await Localization.getLocalizationAsync();
        const spanish = locale.substring(0, 2);
        if (spanish === 'es') {
          await AsyncStorage.setItem('Language', 'es-mx');
          setLanguage('es-mx');
        } else {
          await AsyncStorage.setItem('Language', 'en-us');
          setLanguage('en-us');
        }
      }
    })();
  }, []);

  const handleEnglish = () => {
    (async () => {
      await AsyncStorage.setItem('Language', 'en-us');
      analytics.track('selected language', {
        selected_language: 'en-us',
      });
      analytics.people_set({
        selected_language: 'en-us',
      });
      // Segment?.cio?.identify(loggedInUserId, {
      //   'Selected language': 'en-us',
      //   email: loggedInUserEmail
      // });
      // Segment?.cio?.track(loggedInUserId, {
      //   name: 'selected language', data: {
      //     selected_language: 'en-us',
      //   }
      // });
      setLanguage('en-us');
      Navigation.reset({
        index: 0,
        routes: [{ name: 'GetStarted' }],
      });
      onPressBack();
    })();
  };
  const handleSpenish = () => {
    (async () => {
      await AsyncStorage.setItem('Language', 'es-mx');
      analytics.track('selected language', {
        selected_language: 'es-mx',
      });
      analytics.people_set({
        selected_language: 'es-mx',
      });
      // Segment?.cio?.identify(loggedInUserId, {
      //   'Selected language': 'es-mx',
      //   email: loggedInUserEmail
      // });
      // Segment?.cio?.track(loggedInUserId, {
      //   name: 'selected language', data: {
      //     selected_language: 'es-mx',
      //   }
      // });
      setLanguage('es-mx');
      Navigation.reset({
        index: 0,
        routes: [{ name: 'GetStarted' }],
      });
      onPressBack();
    })();
  };
  return (
    <Modal visible={Visibility}>
      <View style={styles.mainContainer}>
        <View style={styles.flexDirection}>
          <Text style={[styles.selectLanguage, Typography.Bodybold]}>Select lanaguage</Text>
          <TouchableOpacity
            style={{ justifyContent: 'center', alignSelf: 'center' }}
            onPress={onPressBack}
          >
            <Cross />
          </TouchableOpacity>
        </View>
        <View style={styles.viewLine} />
        <TouchableOpacity style={styles.flexDirection} onPress={() => handleSpenish()}>
          <View style={{ flexDirection: 'row' }}>
            <SpenishFlag />
            <Text
              style={[
                styles.languageTitle,
                Typography.Label,
                { color: language === 'en-us' ? Colors.primaryGround900 : Colors.loProGreen },
              ]}
            >
              español
            </Text>
          </View>
          {language != 'en-us' && <CircleLanguage />}
        </TouchableOpacity>
        <View style={styles.viewLine} />
        <TouchableOpacity style={styles.flexDirection} onPress={() => handleEnglish()}>
          <View style={{ flexDirection: 'row' }}>
            <EnglishFlag />
            <Text
              style={[
                styles.languageTitle,
                Typography.Label,
                { color: language === 'en-us' ? Colors.loProGreen : Colors.primaryGround900 },
              ]}
            >
              english
            </Text>
          </View>
          {language === 'en-us' && <CircleLanguage />}
        </TouchableOpacity>
        <View style={styles.viewLineMargin} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    width: '70%',
    paddingVertical: 26,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 16,
    position: 'absolute',
    borderBottomEndRadius: 16,
    top: '9%',
    alignSelf: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 13,
  },
  flexDirection: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  selectLanguage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primaryGround900,
    alignSelf: 'center',
  },
  languageTitle: {
    fontSize: 16,
    textTransform: 'uppercase',
    marginLeft: 13,
    color: Colors.primaryGround900,
    alignSelf: 'center',
  },
  viewLine: {
    height: 1,
    marginVertical: 13,
    backgroundColor: Colors.lightGround400,
    width: '100%',
  },
  viewLineMargin: {
    height: 1,
    marginTop: 13,
    backgroundColor: Colors.lightGround400,
    width: '100%',
  },
});
