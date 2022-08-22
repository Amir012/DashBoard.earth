import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, Image } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from 'navigation/types';
import Header from 'components/Header';
import HeaderLanguage from 'components/HeaderLanguage';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Button from 'components/Button';
import { images } from 'assets/images';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';
import SelectLanguageModal from 'components/SelectLanguageModal';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';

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
    <View style={[sharedStyles.container, { paddingTop: 33 }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ marginHorizontal: 10 }}>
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
          title="DASHBOARD EARTH"
          titleStyle={[sharedStyles.onboardingFirstScreen, Typography.OnboardingBranding]}
        />
        <Image
          style={sharedStyles.imgViewOne}
          resizeMode="stretch"
          source={images.rainwatercapture}
        />
        <View style={sharedStyles.content}>
          <TitleText
            style={[
              sharedStyles.onboardingText,
              sharedStyles.textMargin,
              Typography.OnboardingType,
              { textAlign: 'left' },
            ]}
          >
            {LanguageTranslation('ONBOARDING_SCREEN_TWO', language)}
          </TitleText>
          <View style={sharedStyles.bottomContent}>
            <Button
              type="primary"
              label={LanguageTranslation('SIGN_UP', language)}
              style={sharedStyles.btn}
              labelStyle={[sharedStyles.btnLabel, Typography.ButtonCopy]}
              onPress={handleGetStarted}
            />
            <RegularText
              onPress={handleSignIn}
              style={[sharedStyles.signInText, Typography.hyperLink]}
            >
              {LanguageTranslation('SIGN_IN', language)}
            </RegularText>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default OnboardingFirstScreen;
