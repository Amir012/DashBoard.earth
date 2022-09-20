import React, { useCallback, useEffect, useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import BackBold from 'assets/svg/BackBold.svg';
import Button from 'components/Button';
import RegularText from 'components/RegularText';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCESS_TOKEN } from 'services/storage';
import { IS_LOGGED_IN, USER_EMAIL } from 'modules/Auth';
import { useApolloClient, useQuery } from '@apollo/client';
import Input from 'components/Input';
import Colors from 'constants/Colors';
import { analytics } from 'services/analytics';
import { EsTermsURI, termsURI } from 'services/links';
import { useSegment } from 'hooks/useSegment';
import { useResetRecoilState } from 'recoil';
import { LoggedInUserId } from '../../services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Typography from 'constants/Typography';
import { TextInput } from 'react-native-paper';
import { styles } from './styles';

const Logout: React.FC = ({ userId }) => {
  const [defaultLanguage, setDefaultLanguage] = useState();
  const resetList = useResetRecoilState(LoggedInUserId); // add state logic for swiches
  const client = useApolloClient();
  const navigation = useNavigation();
  const { data } = useQuery(USER_EMAIL, {
    variables: { userId },
  });
  const { Segment } = useSegment();
  const language = useRecoilState(LanguageData);

  useEffect(() => {
    (async () => {
      let selectedLanguage = await AsyncStorage.getItem('Language');
      setDefaultLanguage(selectedLanguage);
    })();
  }, []);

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
      analytics.track('logout', { 'logged in': false });
      Segment.trackWithProperties('logout', { 'logged in': false });
      analytics.reset();
      Segment.reset();
    });
  }, []);

  const handleTermsLinkPress = () => {
    navigation.navigate('WebView', {
      uri: defaultLanguage == 'es-mx' ? EsTermsURI : termsURI,
    });
  };

  return (
    <View style={styles.settingContainer}>
      <View style={styles.settingInner}>
        <View>
          <TouchableOpacity
            style={styles.settingBackButton}
            onPress={() => navigation.goBack()}
          >
            <BackBold width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
          <Text style={[styles.settingHeaderTitle, Typography.HeadingMedium]}>
            {LanguageTranslation('Settings', language[0])}
          </Text>
          <View style={styles.settingCredentialContainer}>
            {data && (
              <>
                <Input
                  right={
                    <TextInput.Icon
                      name={'email'}
                      style={{ marginTop: 16 }}
                      color={Colors.iconGray}
                    />
                  }
                  inputStyle={styles.settingInput}
                  editable={false}
                  value={data?.user?.emailsByOwnerId?.nodes[0]?.email}
                />
              </>
            )}
          </View>
          <TouchableOpacity
            onPress={handleTermsLinkPress}
            style={styles.settingTermsContainer}
          >
            <RegularText style={styles.settingTermsLinkText}>
              {LanguageTranslation('T&C', language[0])}
            </RegularText>
          </TouchableOpacity>
        </View>
        <View style={styles.settingBottom}>
          <Button
            style={{ backgroundColor: Colors.lightGreen, marginBottom: 28 }}
            label={LanguageTranslation('FORMS_DOWNLOAD', language[0])}
            onPress={() => navigation.navigate('FormDownload')}
          />
          <Button
            style={{ backgroundColor: Colors.lightGreen, marginBottom: 28 }}
            label={LanguageTranslation('DELETE_ACCOUNT', language[0])}
            disabled={!data}
            onPress={() =>
              navigation.navigate('AccountDeletionScreen', {
                email: data?.user?.emailsByOwnerId?.nodes[0]?.email,
              })
            }
          />
          <Button
            style={{ backgroundColor: Colors.waterGreen, marginBottom: 30 }}
            label={LanguageTranslation('LOGOUT', language[0])}
            onPress={handleLogout}
          />
        </View>
      </View>
    </View>
  );
};

export const ProfileSettings = () => {
  const [userId, setUserId] = React.useState(null);
  React.useEffect(() => {
    (async () => {
      const Id: any = await AsyncStorage.getItem('USER_ID');
      setUserId(Id);
    })();
  }, []);
  // if (userId) {
  return <Logout userId={userId} />;
  // }
};

export default ProfileSettings;
