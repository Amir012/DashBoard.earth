import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Animated,
  Text,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import CactusRight from 'assets/svg/CactusRight.svg';
import CactusLeft from 'assets/svg/CactusLeft.svg';
import Screen from 'components/Screen';
import BackBold from 'assets/svg/BackBold.svg';
import TitleText from 'components/TitleText';
import { useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';

interface Props {
  navigation: any;
  route: any;
}

const OnboardingWin: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const [size, setSize] = useState(new Animated.Value(140));
  const [width, setwidth] = useState(new Animated.Value(180));
  useEffect(() => {
    Animated.timing(size, {
      toValue: 192,
      duration: 1000,
      useNativeDriver: false,
    }).start();
    Animated.timing(width, {
      toValue: 210,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);

  const handlePress = () => {
    analytics.track('onboarding - screen 5 complete');
    Segment?.cio?.track(loggedInUserId,{name:'onboarding - screen 5 complete'});
    navigation.navigate('OnboardingLetsGo');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={sharedStyles.laWinContainer}>
        <Animated.View
          style={[sharedStyles.laWinImageRight, { height: size, width: width }]}
        >
          <CactusRight style={[{ transform: [{ scale: 1.2 }] }]} />
        </Animated.View>
        <Animated.View
          style={[sharedStyles.laWinImageLeft, { height: size, width: width }]}
        >
          <CactusLeft style={[{ transform: [{ scale: 1.2 }] }]} />
        </Animated.View>
        <TouchableOpacity
          style={sharedStyles.laWinBackButton}
          onPress={() => navigation.goBack()}
        >
          <BackBold width={18} color={Colors.touchResponsiveItems} />
        </TouchableOpacity>
        <ImageBackground
          source={require('../../assets/images/star.png')}
          style={sharedStyles.laWinBackImg}
        >
          <Text style={sharedStyles.laWinWinText}>
            {LanguageTranslation('ONBOARDING_SCREEN_SIX_1', language)}
          </Text>
        </ImageBackground>
        <Text style={sharedStyles.laWinDesText}>
          {LanguageTranslation('ONBOARDING_SCREEN_SIX_2', language)}
        </Text>
        <Text style={sharedStyles.laWinGaintText}>
          {'46,053'}
        </Text>
        <TitleText style={sharedStyles.laWinSubTitleText}>
          {LanguageTranslation('ONBOARDING_SCREEN_SIX_3', language)}
        </TitleText>
        <View style={sharedStyles.laWinRowView}>
          <View style={{ width: '45%' }}>
            <Text
              style={sharedStyles.laWinNumericText} >
              {'74K'}
            </Text>
            <Text style={sharedStyles.laWinDetailText}>
              {LanguageTranslation('ONBOARDING_SCREEN_SIX_4', language)}
            </Text>
          </View>
          <View style={{ width: '45%' }}>
            <Text
              style={sharedStyles.laWinNumericTextOne}>
              {'5,019'}
            </Text>
            <Text style={sharedStyles.laWinDetailText}>
              {LanguageTranslation('ONBOARDING_SCREEN_SIX_5', language)}
            </Text>
          </View>
        </View>
        <Button
          style={sharedStyles.laWinButton}
          type='primary'
          label={LanguageTranslation('NEXT', language)}
          onPress={() => handlePress()}
        />
      </ScrollView>
    </Screen >
  );
};

export default OnboardingWin;
