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
import { useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';

interface Props {
  navigation: any;
  route: any
}

const OnboardingLetsGo: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const key = route?.params?.key;
  const { Segment } = useSegment();
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const handlePress = () => {
    analytics.track('onboarding - screen 6 onboarding complete');
    Segment?.cio?.track(loggedInUserId, { name: 'onboarding - screen 6 onboarding complete' });
    analytics.track('onboarding - programs options');
    Segment?.cio?.track(loggedInUserId, { name: 'onboarding - programs options' });
    navigation.navigate('PathOnboarding', { key: key });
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
        <Text style={sharedStyles.letsGoDesText}>
          {LanguageTranslation('ONBOARDING_SCREEN_SEVEN_1', language)}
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
              language
            )}
            onPress={() => handlePress()}
          />
        </ImageBackground>
      </ScrollView>
    </Screen>
  );
};
export default OnboardingLetsGo;
