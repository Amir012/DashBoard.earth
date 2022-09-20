import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Linking,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { styles } from './styles';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import * as Updates from 'expo-updates';
import { termsURI, EsTermsURI } from 'services/links';
import { IS_LOGGED_IN } from 'modules/Auth';
import { useRecoilState, useRecoilValue, useResetRecoilState } from 'recoil';
import { BranchParamsList, LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import CustomBackButton from 'screens/youScreen/components/CustomBackButton';
import SettingButton from './components/SettingButton';
import CircleLanguage from 'assets/svg/CircleLanguage.svg';
import EnglishFlag from 'assets/svg/english.svg';
import SpenishFlag from 'assets/svg/spenish.svg';
import { ACCESS_TOKEN } from 'services/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import RegularText from 'components/RegularText';
import { useApolloClient } from '@apollo/client';

const UserSettingScreen: React.FC<Props> = ({ navigation }) => {
  const resetList = useResetRecoilState(LoggedInUserId);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const client = useApolloClient();
  const [handlePopUp, setHandlePopUp] = useState(false);
  const BranchParams = useResetRecoilState(BranchParamsList);
  const languages = useRecoilState(LanguageData);
  const [language, setLanguage] = useState('');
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
        $selected_language: 'en-us',
      });
      analytics.people_set({
        $selected_language: 'en-us',
      });
      Segment.identifyWithTraits(loggedInUserId, {
        $selected_language: 'en-us',
      });
      Segment.trackWithProperties('selected language', {
        $selected_language: 'en-us',
      });
      setLanguage('en-us');
      Updates.reloadAsync();
    })();
  };
  const handleSpenish = () => {
    (async () => {
      await AsyncStorage.setItem('Language', 'es-mx');
      analytics.track('selected language', {
        $selected_language: 'es-mx',
      });
      analytics.people_set({
        $selected_language: 'es-mx',
      });
      Segment.identifyWithTraits(loggedInUserId, {
        $selected_language: 'es-mx',
      });
      Segment.trackWithProperties('selected language', {
        $selected_language: 'es-mx',
      });
      setLanguage('es-mx');
      Updates.reloadAsync();
    })();
  };

  const handleBackNavigation = () => {
    navigation.goBack();
  };
  const handleTermsLinkPress = () => {
    navigation.navigate('WebView', {
      uri: language == 'es-mx' ? EsTermsURI : termsURI,
    });
  };
  const handleResetPasswordNavigation = () => {
    navigation.navigate('ResetPasswordScreen');
  };
  const handleDeleteAccountNavigation = () => {
    navigation.navigate('AccountDeletionScreen');
  };
  const handleFormDownload = () => {
    navigation.navigate('FormDownload');
  };
  const handleNotNow = () => {
    setHandlePopUp(false);
  };
  const handleGoToSetting = () => {
    Linking.openSettings();
    setHandlePopUp(false);
  };
  const handleUserDetail = () => {
    navigation.navigate('UserAccountDetails');
  };
  const handleLogout = useCallback(async () => {
    AsyncStorage.removeItem('pagination');
    AsyncStorage.removeItem('ADDRESS');
    AsyncStorage.removeItem(ACCESS_TOKEN).then(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'GetStarted' }],
      });
      client.writeQuery({
        query: IS_LOGGED_IN,
        data: {
          isLoggedIn: false,
        },
      });
      client.resetStore();
      resetList();
      BranchParams();
      analytics.track('logout', { 'logged in': false });
      Segment.trackWithProperties('logout', { 'logged in': false });
      analytics.reset();
      Segment.reset();
    });
  }, []);
  return (
    <View style={styles.settingMain}>
      <ScrollView
        style={styles.userSettingScroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <CustomBackButton
          containerStyle={styles.backButton}
          disable
          onPress={handleBackNavigation}
        />
        <Text style={styles.userSettingTitle}>
          {LanguageTranslation('SETTINGS_CAP', languages[0])}
        </Text>
        <ImageBackground
          style={styles.userSettingBackImg}
          source={require('../../assets/images/YouBackground.png')}
        >
          <View style={{ marginTop: 40 }}>
            <SettingButton
              title={LanguageTranslation('ACCOUNT_DETAILS', languages[0])}
              onPress={handleUserDetail}
              description={LanguageTranslation(
                'ACCOUNT_DETAILS_SUBTITLE',
                languages[0]
              )}
            />
          </View>
          <View style={styles.languageBtnView}>
            <Text style={styles.languageBtnTitle}>
              {LanguageTranslation('LANGUAGE_PREFERENCES', languages[0])}
            </Text>
            <View style={{ alignSelf: 'flex-end' }}>
              <TouchableOpacity
                style={[
                  styles.flexDirection,
                  {
                    backgroundColor:
                      language != 'en-us'
                        ? Colors.waterGreen
                        : Colors.lightGreen,
                  },
                ]}
                onPress={() => handleEnglish()}
              >
                <View style={{ flexDirection: 'row' }}>
                  <View style={{ marginLeft: 10 }}>
                    <EnglishFlag />
                  </View>
                  <Text style={[styles.languageTitle]}>english</Text>
                </View>
                <View style={{ marginRight: 10 }}>
                  {language === 'en-us' && <CircleLanguage />}
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.flexDirectionOne,
                  {
                    backgroundColor:
                      language === 'en-us'
                        ? Colors.waterGreen
                        : Colors.lightGreen,
                  },
                ]}
                onPress={() => handleSpenish()}
              >
                <View style={{ flexDirection: 'row' }}>
                  <View style={{ marginLeft: 10 }}>
                    <SpenishFlag />
                  </View>
                  <Text style={[styles.languageTitle]}>español</Text>
                </View>
                <View style={{ marginRight: 10 }}>
                  {language != 'en-us' && <CircleLanguage />}
                </View>
              </TouchableOpacity>
            </View>
          </View>
          {handlePopUp ? (
            <View style={styles.notificationBtnView}>
              <Text style={styles.languageBtnTitle}>
                {LanguageTranslation('NOTIFICATION_PREFERENCES', languages[0])}
              </Text>
              <View style={styles.popUpModal}>
                <Text style={styles.popupTitle} numberOfLines={5}>
                  {
                    'Update your preferences in your phone settings by tapping below. In your phone  settings, go to >notifications>notification style>Dashboard.earth>toggle on Allow notifications.'
                  }
                  {/* {LanguageTranslation('NOTIFICATION_SETTING_PROMPT_TEXT', languages[0])} */}
                </Text>
                <View style={styles.popupBorder} />
                <View style={styles.popupRowView}>
                  <TouchableOpacity
                    style={styles.popupViewOne}
                    onPress={handleNotNow}
                  >
                    <Text style={styles.popupBtnText}>
                      {LanguageTranslation('NOT_NOW', languages[0])}
                    </Text>
                  </TouchableOpacity>
                  <View style={styles.popupVerticalBorder} />
                  <TouchableOpacity
                    style={styles.popupView}
                    onPress={handleGoToSetting}
                  >
                    <Text style={styles.popupBtnText}>
                      {LanguageTranslation('GO_TO_SETTINGS', languages[0])}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.notificationBtnView}>
              <Text style={styles.languageBtnTitle}>
                {LanguageTranslation('NOTIFICATION_PREFERENCES', languages[0])}s
              </Text>
              <Button
                label={'UPDATE'}
                style={styles.notificationBtn}
                onPress={() => setHandlePopUp(true)}
              />
            </View>
          )}
          <SettingButton
            onPress={handleDeleteAccountNavigation}
            title={LanguageTranslation('DELETE_ACCOUNT', languages[0])}
            description={LanguageTranslation(
              'DELETE_ACCOUNT_TEXT',
              languages[0]
            )}
          />
          <SettingButton
            onPress={handleResetPasswordNavigation}
            title={LanguageTranslation('RESET_PASSWORD', languages[0])}
            description={LanguageTranslation(
              'RESET_YOUR_PASSWORD_TEXT',
              languages[0]
            )}
          />
          <SettingButton
            onPress={handleFormDownload}
            title={LanguageTranslation('FORMS_DOWNLOAD_CAP', languages[0])}
            description={LanguageTranslation(
              'FORM_DOWNLOAD_TEXT',
              languages[0]
            )}
          />
          <TouchableOpacity
            onPress={handleTermsLinkPress}
            style={styles.settingTermsContainer}
          >
            <RegularText style={styles.settingTermsLinkText}>
              {LanguageTranslation(
                'TERMS_CONDITIONS_PRIVACY_POLICY',
                languages[0]
              )}
            </RegularText>
          </TouchableOpacity>
          <Button
            style={styles.settingLogoutBtn}
            label={LanguageTranslation('LOGOUT', languages[0])}
            onPress={handleLogout}
          />
        </ImageBackground>
      </ScrollView>
    </View>
  );
};
export default UserSettingScreen;
