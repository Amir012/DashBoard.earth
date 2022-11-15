import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Animated,
  Text,
  BackHandler,
} from 'react-native';
import Button from 'components/Button';
import CactusRight from 'assets/svg/CactusRight.svg';
import CactusLeft from 'assets/svg/CactusLeft.svg';
import Screen from 'components/Screen';
import { useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { useFocusEffect } from '@react-navigation/native';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';
import CustomOnboardingGoalCard from './components/CustomOnboaringGoalCard';

interface Props {
  navigation: any
}

const OnboardingGoal: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const [size, setSize] = useState(new Animated.Value(140));
  const [width, setwidth] = useState(new Animated.Value(180));
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [])
  );

  const handlePress = () => {
    analytics.track('onboarding - screen 4 complete');
    Segment?.cio?.track(loggedInUserId,{name:'onboarding - screen 4 complete'});
    navigation.navigate('OnboardingWin');
  };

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

  return (
    <Screen>
      <ScrollView contentContainerStyle={sharedStyles.laWinContainer}>
        <Animated.View
          style={[sharedStyles.goalImageRight, { height: size, width: width }]}
        >
          <CactusRight style={[{ transform: [{ scale: 1.2 }] }]} />
        </Animated.View>
        <Animated.View
          style={[sharedStyles.goalImageLeft, { height: size, width: width }]}
        >
          <CactusLeft style={[{ transform: [{ scale: 1.2 }] }]} />
        </Animated.View>
        <Text style={sharedStyles.goalHeaderTitle}>
          {LanguageTranslation('ONBOARDING_SCREEN_FIVE_1', language)}
        </Text>
        <Text style={sharedStyles.goalSubTitle}>
          {LanguageTranslation('ONBOARDING_SCREEN_FIVE_2', language)}
        </Text>
        <View style={{ marginBottom: 20 }}>
          <CustomOnboardingGoalCard
            title={"Tree Canopy/Temperature"}
            description={LanguageTranslation('ONBOARDING_SCREEN_FIVE_4', language)}
            source={require('../../assets/images/IconCanopy.png')}
          />
          <CustomOnboardingGoalCard
            title={"Composting/Reusables"}
            description={LanguageTranslation('ONBOARDING_SCREEN_FIVE_6', language)}
            source={require('../../assets/images/IconComposting.png')}
          />
          <CustomOnboardingGoalCard
            title={"Biodiversity Hotspot"}
            description={LanguageTranslation('ONBOARDING_SCREEN_FIVE_8', language)}
            source={require('../../assets/images/IconBio.png')}
          />
          <CustomOnboardingGoalCard
            title={"Water Independence"}
            description={LanguageTranslation('ONBOARDING_SCREEN_FIVE_10', language)}
            source={require('../../assets/images/IconImpact.png')}
          />
        </View>
        <Button
          style={sharedStyles.goalButton}
          type='primary'
          label={LanguageTranslation('ONBOARDING_SCREEN_FIVE_11', language)}
          onPress={() => handlePress()}
        />
      </ScrollView>
    </Screen>
  );
};
export default OnboardingGoal;
