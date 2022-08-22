import React from 'react';
import { Image, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Header from '../../components/Header';
import RegularText from '../../components/RegularText';
import Colors from '../../constants/Colors';
import Screen from '../../components/Screen';
import Button from '../../components/Button';
import { images } from '../../assets/images';
import { LanguageTranslation } from '../../utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from '../../services/state';
import { styles } from './styles';

const SendEmailScreen: React.FC = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const handleNext = () => {
    navigation.navigate('SignIn');
  };
  const handleBack = () => {
    navigation.navigate('SignIn');
  };
  return (
    <Screen style={styles.sendEmailContainer}>
      <SafeAreaView style={styles.sendEmailContainer}>
        <Header
          showBackButton
          titleStyle={{ color: Colors.mainlyGreen }}
          customBack={handleBack}
          title="DASHBOARD.EARTH"
        />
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
              {LanguageTranslation('password_reset', language[0])}
            </RegularText>

            <Image style={{ alignSelf: 'center' }} source={images.onboarding2} />

            <Button
              style={styles.forgotButton}
              type="primary"
              label={LanguageTranslation('SIGN_IN', language[0])}
              onPress={handleNext}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};

export default SendEmailScreen;
