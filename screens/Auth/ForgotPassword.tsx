import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  View,
  Platform,
  TextInput,
} from 'react-native';
import { useMutation } from '@apollo/client';
import Header from '../../components/Header';
import RegularText from '../../components/RegularText';
import Colors from '../../constants/Colors';
import Screen from '../../components/Screen';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { LoginResponse, FORGOT_PASWORD } from '../../modules/Auth';
import { isEmailValid } from './helpers';
import { LanguageTranslation } from '../../utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from '../../services/state';
import LoadingButton from '../../components/LoadinButton';
import { styles } from './styles';

const ForgotPasswordScreen: React.FC = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const passwordRef = useRef<TextInput>(null);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>(undefined);

  const [forgotPassword, { loading }] = useMutation<LoginResponse>(FORGOT_PASWORD);

  const notFilled = email.length === 0;

  const handleNext = useCallback(() => {
    if (!isEmailValid(email)) {
      setEmailError(`${LanguageTranslation('email_incorrect_format', language[0])}`);
      return;
    }
    (async () => {
      await forgotPassword({ variables: { email } });
      navigation.navigate('SendEmail');
    })();
  }, [email]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  return (
    <Screen style={styles.SignIncontainer}>
      <SafeAreaView style={styles.SignIncontainer}>
        <Header titleStyle={{ color: Colors.black }} showBackButton title="DASHBOARD.EARTH" />
        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.forgotScrollViewContainer}
            keyboardShouldPersistTaps="handled"
          >
            <RegularText style={styles.forgotTitle}>
              Please enter your email address and we will send you an email to reset your password
            </RegularText>
            <View>
              <Input
                error={emailError}
                style={styles.forgotInput}
                label={LanguageTranslation('EMAIL_ADDRESS', language[0])}
                value={email}
                inputStyle={{ color: Colors.black }}
                onChangeText={setEmail}
                autoFocus
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                textContentType="emailAddress"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            {loading ? (
              <LoadingButton />
            ) : (
              <Button
                style={styles.forgotButton}
                label={LanguageTranslation('SEND_EMAIL', language[0])}
                onPress={handleNext}
                disabled={notFilled}
              />
            )}
            <View />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};

export default ForgotPasswordScreen;
