import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useApolloClient, useLazyQuery, useMutation } from '@apollo/client';
import Header from 'components/Header';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import Button from 'components/Button';
import Input from 'components/Input';
import { TextInput } from 'react-native-paper';
import { LOGIN, IS_LOGGED_IN, USER_ID, LoginResponse, CURRENT_USER_DISPLAY_NAME } from 'modules/Auth';
import { ACCESS_TOKEN } from 'services/storage';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { isEmailValid } from './helpers';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData, LoggedInUserEmail, LoggedInUserId, UserSavedLocationWithBound } from 'services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import LoadingButton from 'components/LoadinButton';
import { styles } from './styles';
import { GET_USER_LOCATION } from 'modules/Program';
import CustomForgotButton from './component/CustomForgotButton';
import * as Notifications from "expo-notifications";

interface Props {
  navigation: any
}

const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const [PVisible, setPVisible] = useState(true);
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserSavedLocationWithBound = useSetRecoilState(UserSavedLocationWithBound);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const { Segment } = useSegment();
  const notFilled = password.length === 0 || email.length === 0;
  const client = useApolloClient();
  const [login, { data: loginResponse }] =
    useMutation<LoginResponse>(LOGIN);

  const handleNext = useCallback(async () => {
    setLoading(true);
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation('email_incorrect_format', language)}`
      );
      return;
    }
    login({ variables: { email, password } });
  }, [email, password]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: 'no-cache',
    });

  const [getUserDisplayName, { data: userData, loading: userDataLoading }] =
    useLazyQuery(CURRENT_USER_DISPLAY_NAME, {
      fetchPolicy: 'no-cache',
    });

  useEffect(() => {
    (async () => {
      let userID = await AsyncStorage.getItem('USER_ID');
      if (userID) {
        setUserId(userID);
      }
    })();
  }, [loginResponse])

  useEffect(() => {
    if (locationData && !locationLoading && userData) {
      setUserSavedLocationWithBound(locationData);
      Segment?.cio?.identify(userData?.getCurrentUser?.id, {
        first_name: userData?.getCurrentUser?.userSetting?.firstName,
        last_name: userData?.getCurrentUser?.userSetting?.lastName,
        email: email,
      });
      setLoading(false);
      navigation.replace('Root');
    }
  }, [locationData, locationLoading, userData]);

  useEffect(() => {
    (async () => {
      if (loginResponse) {
        if (!loginResponse?.login?.apiToken) {
          setLoading(false);
          alert('Error' + ' Invalid email or password');
          return;
        }
        const { userId, accessToken } = loginResponse?.login?.apiToken;
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem('USER_ID', userId);
        await AsyncStorage.setItem('ADDRESS', 'true');
        await AsyncStorage.setItem("USER_EMAIL", email);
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
        setUserEmail(email);
        let permission: any;
        let token: any;
        let platform: any = Platform.OS;
        try {
          permission = await Notifications.requestPermissionsAsync();
          token = (await Notifications.getDevicePushTokenAsync()).data;
        } catch (error) {
          //There is nothing to do for this case till now
        }
        if (permission?.status === "granted") {
          analytics.people_set({ $notifcations_preferences: "yes" });
          Segment?.cio?.identify(userId, {
            "notifcations settings": "yes",
            push_token: token || '',
            email: email,
          });
          Segment?.cio?.addDevice(userId, token, platform, { primary: true });
        } else if (permission?.status === "denied") {
          analytics.people_set({ $notifcations_preferences: "no" });
          Segment?.cio?.identify(userId, {
            "notifcations settings": "no",
            push_token: token || '',
            email: email,
          });
          Segment?.cio?.addDevice(userId, token, platform, { primary: true });
        }
        analytics.track('login', { 'logged in': true });
        Segment?.cio?.track(userId, {
          name: 'login',
          data: {
            'logged in': true
          }
        });
        // const androidWriteKey = 'EakT1zQn6Oz2PfaWa04q6ag2qhIy0sAx';
        // const iosWriteKey = 'xPnNRGz1HPwQGfGM3RP9Rpe7RO4GEnQU';
        // Segment.initialize({
        //   androidWriteKey,
        //   iosWriteKey,
        // });
        await getUserDisplayName();
        await getUserLocation({ variables: { userId } });
      }
    })();
  }, [loginResponse]);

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
            keyboardShouldPersistTaps='handled'
            bounces={false}
          >
            <Input
              right={<TextInput.Icon name={'email'} color={Colors.iconGray} />}
              label={LanguageTranslation('EMAIL', language)}
              error={emailError}
              value={email}
              onChangeText={setEmail}
              autoFocus
              returnKeyType='next'
              onSubmitEditing={() => passwordRef.current?.focus()}
              textContentType='emailAddress'
              keyboardType='email-address'
              autoCapitalize='none'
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
              value={password}
              onChangeText={setPassword}
              returnKeyType='next'
              onSubmitEditing={notFilled ? undefined : handleNext}
              secureTextEntry={PVisible}
              textContentType='password'
            />
            {loading ? (
              <LoadingButton containerStyle={styles.button} />
            ) : (
              <Button
                style={styles.button}
                type='primary'
                labelStyle={styles.buttonText}
                label={LanguageTranslation('SIGN_IN', language)}
                onPress={handleNext}
                disabled={notFilled}
              />
            )}
            <CustomForgotButton navigation={navigation} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};
export default SignInScreen;
