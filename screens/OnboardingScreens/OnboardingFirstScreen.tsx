import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, ImageBackground } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from 'navigation/types';
import Header from 'components/Header';
import HeaderLanguage from 'components/HeaderLanguage';
import TitleText from 'components/TitleText';
import Button from 'components/Button';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';
import SelectLanguageModal from 'components/SelectLanguageModal';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { styles } from './styles';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'Onboarding1'>;
}

const OnboardingFirstScreen: React.FC<Props> = ({ navigation }) => {
  const { Segment } = useSegment();
  const [languageSelection, setLanguageSelection] = useState(false);
  const language = useRecoilValue(LanguageData);

  const handleGetStarted = useCallback(() => {
    analytics.track('onboarding - start');
    Segment.track('onboarding - start');
    navigation.navigate('SignUp');
  }, []);

  const handleSignIn = useCallback(() => {
    analytics.track('onboarding - sign in');
    Segment.track('onboarding - sign in');
    navigation.navigate('SignIn');
  }, []);

  useEffect(() => {
    analytics.track('splash screen');
    Segment.track('splash screen');
  }, []);

  const handlePressBack = () => {
    //Doing nothing for the time being
  };
  const handleLanguage = () => {
    setLanguageSelection(true);
  };

  return (
    <View style={styles.LaFirstScreenMain}>
      <ImageBackground
        style={styles.LaFirstScreenBackImg}
        resizeMode={'cover'}
        source={require('../../assets/images/getStartedBackground.png')}
      >
        <View style={{ flex:1}}>
          <View style={{flex:1.4}}>
            <View style={{ marginHorizontal: 26, marginTop: 52 }}>
              <HeaderLanguage
                right
                title={'DASHBOARD.EARTH'}
                onPressBack={handlePressBack}
                onPressLangugae={handleLanguage}
              />
              <SelectLanguageModal
                Visibility={languageSelection}
                Navigation={navigation}
                onSubmit={() => {}}
                onPressBack={() => {
                  setLanguageSelection(false);
                }}
              />
            </View>
            <Header
              title='DASHBOARD.EARTH'
              titleStyle={styles.LaFirstScreenHeader}
            />
          </View>
          <View style={{flex:1, marginTop:150}}>
            <TitleText style={styles.LaFirstScreenTitle}>
              {/* {LanguageTranslation('ONBOARDING_SCREEN_TWO', language)} */}
              {'Together, we can crowdsource climate action. '}
            </TitleText>
            <View style={styles.LaFirstScreenButtonView}>
              <Button
                type='primary'
                label={LanguageTranslation('SIGN_UP', language)}
                style={sharedStyles.btn}
                labelStyle={[sharedStyles.btnLabel, Typography.ButtonCopy]}
                onPress={handleGetStarted}
              />
              <Button
                label={LanguageTranslation('SIGN_IN', language)}
                style={sharedStyles.onboardingFirstSignInBtn}
                labelStyle={[sharedStyles.btnLabel, Typography.ButtonCopy]}
                onPress={handleSignIn}
              />
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};
export default OnboardingFirstScreen;
