import React from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import BackWhite from 'assets/svg/BackWhite.svg';
import Typography from 'constants/Typography';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';

interface Props {}

const OnboardingLetsGo: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const { Segment } = useSegment();
  const handlePress = () => {
    analytics.track('onboarding - screen 6 onboarding complete');
    Segment.track('onboarding - screen 6 onboarding complete');
    analytics.track('onboarding - programs options');
    Segment.track('onboarding - programs options');
    navigation.navigate('WelcomeScreen', {
      Previous_Screen: 'LAWin',
    });
  };

  return (
    <Screen style={{ backgroundColor: Colors.boldBlue }}>
      <ScrollView contentContainerStyle={sharedStyles.letsGoContainer}>
        <TouchableOpacity
          style={sharedStyles.laWinBackButton}
          onPress={() => navigation.goBack()}
        >
          <BackWhite width={18} color={Colors.touchResponsiveItems} />
        </TouchableOpacity>
        <Text style={[sharedStyles.letsGoDesText, Typography.OnboardingType]}>
          {LanguageTranslation('ONBOARDING_SCREEN_SEVEN_1', language[0])}
        </Text>
        <ImageBackground
          style={sharedStyles.letsGoBackImg}
          resizeMode='cover'
          source={require('../../assets/images/OnboardingGo.png')}
        >
          <Button
            style={sharedStyles.letsGoButton}
            type='primary'
            label={LanguageTranslation(
              'ONBOARDING_SCREEN_SEVEN_2',
              language[0]
            )}
            onPress={() => handlePress()}
          />
        </ImageBackground>
      </ScrollView>
    </Screen>
  );
};

export default OnboardingLetsGo;
