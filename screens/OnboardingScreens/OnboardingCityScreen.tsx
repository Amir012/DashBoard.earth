import Colors from 'constants/Colors';
import React, { useCallback, useState, useEffect } from 'react';
import {
  View,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Text,
} from 'react-native';
import { analytics } from 'services/analytics';
import { FontAwesome } from '@expo/vector-icons';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { styles } from './styles';
import { useRecoilValue } from 'recoil';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { TextInput } from 'react-native-paper';
import Input from 'components/Input';
import { isEmailValid, isNameValid } from '../Auth/helpers';
import Button from 'components/Button';
import Typography from 'constants/Typography';
import { useSegment } from 'hooks/useSegment';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OnboardingCityScreen = ({ navigation, route }) => {
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const key = route?.params?.key;
  const description = route?.params?.description;
  const previousScreen = route?.params?.previousScreen;
  const waitListTitle = LanguageTranslation(
    'ONBOARDING_WAITLIST_TITLE',
    language
  );
  const waitListAlternative = LanguageTranslation(
    'ONBOARDING_WAITLIST_ALTERNATIVE TITLE',
    language
  );
  const [city, setCity] = useState(description);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const handleGoBack = () => {
    navigation.goBack();
  };
  useEffect(() => {
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (lastNameError) setLastNameError(undefined);
  }, [email, firstName, lastName]);

  const handleNext = useCallback(() => {
    if (key) {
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
    }
    if (key) {
      analytics.track('joined waitlist', {
        city: city,
      });
      Segment.trackWithProperties('joined waitlist', {
        city: city,
      });
    } else {
      analytics.people_set({ $isLAResident: 'true' });
      analytics.track('joined waitlist', {
        isLAResident: 'true',
        city: city,
      });
      Segment.trackWithProperties('joined waitlist', {
        isLAResident: 'true',
        city: city,
      });
      Segment.identifyWithTraits('joined waitlist', {
        isLAResident: 'true',
      });
    }
    if (previousScreen) {
      navigation.navigate('LAThankYouScreen', { key: 'NonLAFlow' });
    } else {
      navigation.navigate('LAThankYouScreen', { key: 'LAFlow' });
    }
    (async () => {
      await AsyncStorage.setItem('ADDRESS', 'true');
    })();
  }, [email]);

  const notFilled =
    email?.length === 0 ||
    firstName?.length === 0 ||
    lastName?.length === 0 ||
    city?.length === 0;

  const notFilledLA = city?.length === 0;

  return (
    <View style={styles.LaCityMain}>
      <ImageBackground
        style={styles.LaCityBackImg}
        source={require('../../assets/images/OnboardingCityBackground.png')}
      >
        <ScrollView keyboardShouldPersistTaps='always' bounces={false}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <TouchableOpacity
              style={styles.LaCityBackButton}
              onPress={handleGoBack}
            >
              <FontAwesome
                name='angle-left'
                size={32}
                color={Colors.primaryGround900}
              />
            </TouchableOpacity>
            <Text style={styles.LaCityHeader}>
              {key
                ? waitListTitle
                  ? waitListTitle
                  : 'Bring us to your city'
                : waitListAlternative
                ? waitListAlternative
                : `We’re almost there. Bring us to your city`}
            </Text>
            <Text style={styles.LaCityDes}>
              {LanguageTranslation(
                'NON_RESIDENT_CITY_SEARCH_POST_SIGN_UP_SUB_TITLE',
                language
              )}
            </Text>
            <GooglePlacesAutocomplete
              styles={{
                description: {
                  fontSize: 15,
                  fontFamily: 'Lato_400Regular',
                  lineHeight: 17,
                  color: Colors.primaryGround900,
                },
                separator: {
                  backgroundColor: Colors.iconGray,
                },
                container: {
                  marginTop: 40,
                  width: '88%',
                  borderRadius: 2,
                  alignSelf: 'center',
                },
                textInput: {
                  height: 56,
                  borderWidth: 1,
                  justifyContent: 'center',
                  paddingLeft: 16,
                  backgroundColor: Colors.warmNeutralGround,
                  borderColor: Colors.iconGray,
                },
              }}
              disableScroll={false}
              listViewDisplayed={true}
              enablePoweredByContainer={false}
              fetchDetails={true}
              placeholder={
                description
                  ? description
                  : LanguageTranslation('Search', language)
              }
              onPress={(data, details) => {
                setCity(details?.name);
              }}
              textInputProps={{
                clearButtonMode: false,
                onChangeText: (text) => {
                  setEmail('');
                  setFirstName('');
                  setLastName('');
                },
              }}
              onFail={(error) => console.log('error : ', error)}
              query={{
                key: 'AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc',
                language: 'en',
                types: '(cities)',
              }}
            />
            {key ? (
              <>
                {city ? (
                  <>
                    <Input
                      label={LanguageTranslation('EMAIL_ADDRESS', language)}
                      right={
                        <TextInput.Icon
                          name={'email'}
                          color={Colors.iconGray}
                        />
                      }
                      error={emailError}
                      inputStyle={styles.LaCityInput}
                      value={email}
                      onChangeText={setEmail}
                      autoFocus
                      textContentType='emailAddress'
                      keyboardType='email-address'
                      autoCapitalize='none'
                      errorContainer={{ marginLeft: 11 }}
                    />
                    <Input
                      label={LanguageTranslation('FIRST_NAME', language)}
                      error={firstNameError}
                      inputStyle={styles.LaCityInput}
                      value={firstName}
                      onChangeText={setFirstName}
                      textContentType='givenName'
                      errorContainer={{ marginLeft: 11 }}
                    />
                    <Input
                      label={LanguageTranslation('LAST_NAME', language)}
                      error={lastNameError}
                      inputStyle={styles.LaCityInput}
                      value={lastName}
                      onChangeText={setLastName}
                      textContentType='givenName'
                      errorContainer={{ marginLeft: 11 }}
                    />
                  </>
                ) : null}
              </>
            ) : null}
          </KeyboardAvoidingView>
        </ScrollView>
        <Button
          style={styles.LaCityBtn}
          labelStyle={[styles.LaCityBtnText, Typography.ButtonCopy]}
          type='primary'
          label={LanguageTranslation('JOIN_THE_WAITLIST', language)}
          onPress={handleNext}
          disabled={key ? notFilled : notFilledLA}
        />
      </ImageBackground>
    </View>
  );
};
export default OnboardingCityScreen;
