import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  View,
  Text,
  Alert,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useApolloClient, useLazyQuery, useMutation } from '@apollo/client';
import Header from 'components/Header';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import Button from 'components/Button';
import Input from 'components/Input';
import { TextInput } from 'react-native-paper';
import { LOGIN, IS_LOGGED_IN, USER_ID, LoginResponse } from 'modules/Auth';
import { ACCESS_TOKEN } from 'services/storage';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { isEmailValid } from './helpers';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData, LoggedInUserId, UserSavedLocationWithBound } from 'services/state';
import Typography from 'constants/Typography';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import LoadingButton from 'components/LoadinButton';
import { styles } from './styles';
import { GET_USER_LOCATION } from 'modules/Program';

const SignInScreen: React.FC = ({ navigation }) => {
  const [PVisible, setPVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUserId = useSetRecoilState(LoggedInUserId);
  const setUserSavedLocationWithBound = useSetRecoilState(UserSavedLocationWithBound);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const { Segment } = useSegment();
  const notFilled = password.length === 0 || email.length === 0;
  const client = useApolloClient();
  const [login, { data: loginResponse, loading }] = useMutation<LoginResponse>(LOGIN);

  const handleNext = useCallback(async () => {
    if (!isEmailValid(email)) {
      setEmailError(`${LanguageTranslation('email_incorrect_format', language)}`);
      return;
    }
    login({ variables: { email, password } });
    analytics.track('login', { 'logged in': true });
    Segment.trackWithProperties('login', { 'logged in': true });
    const androidWriteKey = 'EakT1zQn6Oz2PfaWa04q6ag2qhIy0sAx';
    const iosWriteKey = 'xPnNRGz1HPwQGfGM3RP9Rpe7RO4GEnQU';

    Segment.initialize({
      androidWriteKey,
      iosWriteKey,
    });
    Segment.trackWithProperties('login', { 'logged in': true });
  }, [email, password]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
  useLazyQuery(GET_USER_LOCATION, {
    fetchPolicy: 'no-cache',
  });

  useEffect(()=>{
    (async () => {
      let userID = await AsyncStorage.getItem('USER_ID');
      if(userID){
        setUserId(userID);
        await getUserLocation({ variables: { userId:userID }});
      }
    })();
  },[loginResponse])

  useEffect(() => {
    if (locationData && !locationLoading) {
      setUserSavedLocationWithBound(locationData);
      navigation.replace('Root');
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    (async () => {
      if (loginResponse) {
        if (!loginResponse?.login?.apiToken) {
          Alert.alert('Error', 'Invalid email or password');
          return;
        }
        const { userId, accessToken } = loginResponse?.login?.apiToken;
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem('USER_ID', userId);
        await AsyncStorage.setItem('ADDRESS', 'true');

        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        client.writeQuery({
          query: IS_LOGGED_IN,
          data: {
            isLoggedIn: await AsyncStorage.getItem(ACCESS_TOKEN),
          },
        });
        setUserId(userId);
        await getUserLocation({ variables: { userId }});
      }
    })();
  },[loginResponse]);

  return (
    <Screen style={styles.SignIncontainer}>
      <SafeAreaView style={styles.SignIncontainer}>
        <Header
          customBack={() => navigation.navigate('Onboarding1')}
          showBackButton
          title={LanguageTranslation('WELCOME', language)}
          titleStyle={{ color: Colors.mainlyGreen }}
        />
        <KeyboardAvoidingView style={styles.screen}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContainer}
            keyboardShouldPersistTaps="handled"
          >
            <View>
              <Input
                right={<TextInput.Icon name={'email'} color={Colors.iconGray} />}
                label={LanguageTranslation('EMAIL', language)}
                error={emailError}
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoFocus
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                textContentType="emailAddress"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Input
                label={LanguageTranslation('PASSWORD', language)}
                right={
                  <TextInput.Icon
                    name={PVisible ? 'eye' : 'eye-off'}
                    onPress={() => setPVisible(!PVisible)}
                    color={Colors.iconGray}
                  />
                }
                ref={passwordRef}
                style={styles.input}
                inputStyle={styles.inputText}
                value={password}
                onChangeText={setPassword}
                returnKeyType="next"
                onSubmitEditing={notFilled ? undefined : handleNext}
                secureTextEntry={PVisible}
                textContentType="password"
              />
              {loading === true ? (
                <LoadingButton containerStyle={{ margin: 10, marginTop: 26 }} />
              ) : (
                <Button
                  style={styles.button}
                  type="primary"
                  labelStyle={[styles.buttonText, Typography.ButtonCopy]}
                  label={LanguageTranslation('SIGN_IN', language)}
                  onPress={handleNext}
                  disabled={notFilled}
                />
              )}
              <TouchableOpacity
                onPress={() => navigation.navigate('ForgotPassword')}
                style={styles.ForgotLink}
              >
                <Text style={[styles.underline, Typography.hyperLink]}>
                  {LanguageTranslation('Forgot_password', language)}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};

export default SignInScreen;
