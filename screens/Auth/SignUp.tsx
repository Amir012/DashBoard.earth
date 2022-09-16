import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ScrollView,
  KeyboardAvoidingView,
  View,
  Alert,
  Text,
  TouchableOpacity,
  ImageBackground,
  Platform,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import Input from 'components/Input';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from 'navigation/types';
import { useApolloClient, useMutation } from '@apollo/client';
import { CREATE_MEMBERSHIP_MUTATION } from '../../modules/Actions';
import {
  REGISTER,
  CREATE_USER_SETTINGS_AND_PROFILE,
  RegisterResponse,
  USER_ID,
  SEND_EMAIL_VERIFICATION,
} from 'modules/Auth';
import { GET_ORGANIZATION } from '../../modules/Actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCESS_TOKEN } from 'services/storage';
import RegularText from 'components/RegularText';
import { EsTermsURI, termsURI } from 'services/links';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import {
  isEmailValid,
  isPasswordValid,
  isPasswordsMatch,
  isNameValid,
} from '../Auth/helpers';
import { TextInput } from 'react-native-paper';
import {
  BranchParamsList,
  LanguageData,
  LoggedInUserId,
} from '../../services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import LoadingButton from 'components/LoadinButton';
import { styles } from './styles';
interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'SignUp'>;
  route: RouteProp<RootStackParamList, 'SignUp'>;
}

const SignUpScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [PVisible, setPVisible] = useState(true);
  const [CPVisible, setCPVisible] = useState(true);
  const passwordRef = useRef<TextInput>(null);
  const passwordConfirmRef = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const { Segment } = useSegment();
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const ParamsList = useRecoilValue(BranchParamsList);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const [passwordConfirmError, setPasswordConfirmError] = useState<
    string | undefined
  >(undefined);
  const lastNameRef = useRef<TextInput>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const setUserID = useSetRecoilState(LoggedInUserId);
  const [defaultLanguage, setDefaultLanguage] = useState();

  const notFilled =
    password.length === 0 ||
    email.length === 0 ||
    passwordConfirm.length === 0 ||
    firstName.length === 0 ||
    lastName.length === 0;

  const client = useApolloClient();

  const [
    register,
    { data: registerResponse, loading: registering, error: registerError },
  ] = useMutation<RegisterResponse>(REGISTER);

  const [
    createUserSettings,
    { data: settingsResponse, loading: creatingSettings },
  ] = useMutation<unknown>(CREATE_USER_SETTINGS_AND_PROFILE);

  const [sendEmail] = useMutation<unknown>(SEND_EMAIL_VERIFICATION);

  const loading = registering || creatingSettings;

  const handleNext = useCallback(() => {
    if (!isNameValid(firstName)) {
      setFirstNameError('Name is too long');
      return;
    }

    if (!isNameValid(lastName)) {
      setLastNameError('Name is too long');
      return;
    }
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation('email_incorrect_format', language)}`
      );
      return;
    }
    if (!isPasswordValid(password)) {
      setPasswordError('Password is to short');
      return;
    }
    if (!isPasswordsMatch(password, passwordConfirm)) {
      setPasswordConfirmError("Passwords don't match");
      return;
    }
    register({ variables: { email, password } })
      .catch((error) => {
        if (error?.message === 'PASSWORD_INSECURE') {
          Alert.alert('Password is Insecure');
        }
      })
      .then((response) => {
        (async () => {
          if (ParamsList?.orgId) {
            createMembership({
              variables: {
                actorId: response?.data?.register?.apiToken?.userId,
                entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
              },
              refetchQueries: [GET_ORGANIZATION],
            }).then((res) => {
              if (
                res?.data?.createMembership?.membership?.entity?.displayName
              ) {
                analytics.people_union({
                  $org_memberships:
                    res?.data?.createMembership?.membership?.entity
                      ?.displayName,
                });
              }
            });
          }
        })();

        if (response) {
          sendEmail({ variables: { email } }).then((res) => {
            if (res) {
              analytics.track('create alias', {
                'Distinct ID': response?.data?.register?.apiToken?.userId,
              });
              Segment.trackWithProperties('create alias', {
                'Distinct ID': response?.data?.register?.apiToken?.userId,
              });

              analytics.track('onboarding - account creation');
              Segment.track('onboarding - account creation');
              navigation.navigate('WelcomeScreen', {
                userId: response?.data?.register?.apiToken?.userId,
              });
            }
          });
        }
      });
    if (registerResponse) {
      const { userId } = registerResponse?.register?.apiToken;
      Segment.trackWithProperties('onboarding - create account', {
        email,
        'first name': firstName,
        'last name': lastName,
        'user Id': userId,
        date: new Date().toDateString(),
      });
    }
  }, [email, password, passwordConfirm]);

  const handleTermsPress = () => {
    navigation.navigate('WebView', {
      uri: defaultLanguage == 'es-mx' ? EsTermsURI : termsURI,
    });
  };

  useEffect(() => {
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (lastNameError) setLastNameError(undefined);
    if (passwordError) setPasswordError(undefined);
    if (passwordConfirmError) setPasswordConfirmError(undefined);
  }, [email, firstName, lastName, password, passwordConfirm]);

  useEffect(() => {
    (async () => {
      let selectedLanguage = await AsyncStorage.getItem('Language');
      setDefaultLanguage(selectedLanguage);
      if (registerResponse) {
        const { userId, accessToken } = registerResponse?.register?.apiToken;
        setUserID(userId);
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem('USER_ID', userId);

        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        const displayName = `${firstName} ${lastName.charAt(0).toUpperCase()}`;
        createUserSettings({
          variables: { userId, displayName, firstName, lastName },
        }).then(async (res) => {
          await AsyncStorage.setItem(
            'ID',
            res?.data?.createUserSetting?.userSetting?.id
          );
        });
        analytics.identify(userId);
        analytics.alias();
        Segment.identify(userId);
        Segment.identifyWithTraits(userId, {
          first_name: firstName,
          last_name: lastName,
          email: email,
        });
        analytics.people_set({
          $first_name: firstName,
          $last_name: lastName,
          $email: email,
          // $zipCode:zip,
          $date: new Date().toDateString(),
        });
      }
    })();
  }, [registerResponse]);

  useEffect(() => {
    if (registerError?.message === 'ACCOUNT_EXISTS') {
      Alert.alert('Account with given email already exists');
    }
  }, [registerError]);

  useEffect(() => {
    if (settingsResponse) {
    }
  }, [settingsResponse]);
  const HandlerFirstName = (e) => {
    setFirstName(e);
  };
  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.LaSignupMain}>
      <ImageBackground
        style={{ width: '100%', height: '100%' }}
        source={require('../../assets/images/signupBackground.png')}
      >
        <TouchableOpacity
          style={styles.LaSignupBackButton}
          onPress={handleGoBack}
        >
          <FontAwesome
            name='angle-left'
            size={32}
            color={Colors.warmNeutralGround}
          />
        </TouchableOpacity>
        <Text style={styles.LaSignupTitle}>{'Join Dashboard.Earth'}</Text>
        <ScrollView keyboardShouldPersistTaps='handled'>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <View>
              <Input
                errorContainer={{ marginLeft: 11 }}
                label={LanguageTranslation('EMAIL_ADDRESS', language)}
                right={
                  <TextInput.Icon name={'email'} color={Colors.iconGray} />
                }
                error={emailError}
                inputStyle={styles.LaSignupInput}
                colorProp={Colors.primaryGround900}
                activeOutlineColor={Colors.lightGreen}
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
                errorContainer={{ marginLeft: 11 }}
                label={LanguageTranslation('FIRST_NAME', language)}
                error={firstNameError}
                colorProp={Colors.primaryGround900}
                activeOutlineColor={Colors.lightGreen}
                value={firstName}
                inputStyle={styles.LaSignupInputOne}
                style={styles.input}
                onChangeText={HandlerFirstName}
                returnKeyType='next'
                onSubmitEditing={() => lastNameRef.current?.focus()}
                textContentType='givenName'
              />
              <Input
                errorContainer={{ marginLeft: 11 }}
                label={LanguageTranslation('LAST_NAME', language)}
                error={lastNameError}
                colorProp={Colors.primaryGround900}
                ref={lastNameRef}
                inputStyle={styles.LaSignupInputOne}
                activeOutlineColor={Colors.lightGreen}
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
                returnKeyType='next'
                onSubmitEditing={notFilled ? undefined : handleNext}
                textContentType='familyName'
              />
              <Input
                errorContainer={{ marginLeft: 11 }}
                label={LanguageTranslation('PASSWORD', language)}
                inputStyle={styles.LaSignupInputOne}
                ref={passwordRef}
                colorProp={Colors.primaryGround900}
                activeOutlineColor={Colors.lightGreen}
                right={
                  <TextInput.Icon
                    name={PVisible ? 'eye' : 'eye-off'}
                    onPress={() => setPVisible(!PVisible)}
                    color={Colors.iconGray}
                  />
                }
                error={passwordError}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                returnKeyType='next'
                onSubmitEditing={() => passwordConfirmRef.current?.focus()}
                secureTextEntry={PVisible}
                textContentType='password'
              />
              <Input
                errorContainer={{ marginLeft: 11 }}
                ref={passwordConfirmRef}
                activeOutlineColor={Colors.lightGreen}
                inputStyle={styles.LaSignupInputOne}
                colorProp={Colors.primaryGround900}
                right={
                  <TextInput.Icon
                    name={CPVisible ? 'eye' : 'eye-off'}
                    color={Colors.iconGray}
                    onPress={() => setCPVisible(!CPVisible)}
                  />
                }
                style={styles.input}
                error={passwordConfirmError}
                label={LanguageTranslation('RETYPE_PASSWORD', language)}
                value={passwordConfirm}
                onChangeText={setPasswordConfirm}
                returnKeyType='next'
                onSubmitEditing={notFilled ? undefined : handleNext}
                secureTextEntry={CPVisible}
                textContentType='password'
              />
            </View>
            <RegularText style={styles.LaSignupTermText}>
              {`${LanguageTranslation('email_password_terms', language)} `}
            </RegularText>
            <RegularText
              onPress={handleTermsPress}
              style={styles.LaSignupLinkText}
            >
              {LanguageTranslation('T&C', language)}
            </RegularText>
            {loading ? (
              <LoadingButton containerStyle={styles.LaSignupButton} />
            ) : (
              <Button
                style={styles.LaSignupButton}
                labelStyle={[styles.LaSignupButtonText, Typography.ButtonCopy]}
                type='primary'
                label={LanguageTranslation('SIGN_UP', language)}
                onPress={handleNext}
                disabled={notFilled}
              />
            )}
          </KeyboardAvoidingView>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export default SignUpScreen;
