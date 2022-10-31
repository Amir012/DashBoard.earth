import React from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Header from 'components/Header';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import Button from 'components/Button';
import { images } from '../../assets/images';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { styles } from './styles';

interface Props {
  navigation: any
}

const SendEmailScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const handleNavigation = () => {
    navigation.navigate('SignIn');
  };
  return (
    <Screen style={styles.sendEmailContainer}>
      <SafeAreaView style={styles.sendEmailContainer}>
        <Header
          showBackButton
          titleStyle={{ color: Colors.mainlyGreen }}
          customBack={handleNavigation}
          title='DASHBOARD.EARTH'
        />
        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.forgotScrollViewContainer}
            keyboardShouldPersistTaps='handled'
            bounces={false}
          >
            <RegularText style={styles.forgotTitle}>
              {LanguageTranslation('password_reset', language)}
            </RegularText>
            <Image
              style={{ alignSelf: 'center' }}
              source={images.onboarding2}
            />
            <Button
              style={styles.forgotButton}
              type='primary'
              label={LanguageTranslation('SIGN_IN', language)}
              onPress={handleNavigation}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};
export default SendEmailScreen;
