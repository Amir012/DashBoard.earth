import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Animated,
  Text,
  Image,
  BackHandler,
} from 'react-native';
import Button from 'components/Button';
import CactusRight from 'assets/svg/CactusRight.svg';
import CactusLeft from 'assets/svg/CactusLeft.svg';
import Screen from 'components/Screen';
import Typography from 'constants/Typography';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { useFocusEffect } from '@react-navigation/native';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { sharedStyles } from './shared';

interface Props {}

const OnboardingGoal: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const { Segment } = useSegment();
  const [size, setSize] = useState(new Animated.Value(140));
  const [width, setwidth] = useState(new Animated.Value(180));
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
    Segment.track('onboarding - screen 4 complete');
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
        <Text style={[sharedStyles.goalHeaderTitle, Typography.HeadingMedium]}>
          {LanguageTranslation('ONBOARDING_SCREEN_FIVE_1', language[0])}
        </Text>
        <Text style={[sharedStyles.goalSubTitle, Typography.HeadingSmall]}>
          {LanguageTranslation('ONBOARDING_SCREEN_FIVE_2', language[0])}
        </Text>
        <View style={{ marginBottom: 20 }}>
          <View style={sharedStyles.goalCard}>
            <Image
              source={require('../../assets/images/IconCanopy.png')}
              style={sharedStyles.goalIcon}
            />
            <View style={sharedStyles.goalInfoContainer}>
              <Text style={[sharedStyles.goalTitleText, Typography.Label]}>
                Tree Canopy/Temperature
              </Text>
              <Text style={[sharedStyles.goalDesText, Typography.Label]}>
                {LanguageTranslation('ONBOARDING_SCREEN_FIVE_4', language[0])}
              </Text>
            </View>
          </View>

          <View style={sharedStyles.goalCard}>
            <Image
              source={require('../../assets/images/IconComposting.png')}
              style={sharedStyles.goalIcon}
            />
            <View style={sharedStyles.goalInfoContainer}>
              <Text style={[sharedStyles.goalTitleText, Typography.Label]}>
                Composting/Reusables
              </Text>
              <Text style={[sharedStyles.goalDesText, Typography.Label]}>
                {LanguageTranslation('ONBOARDING_SCREEN_FIVE_6', language[0])}
              </Text>
            </View>
          </View>

          <View style={sharedStyles.goalCard}>
            <Image
              source={require('../../assets/images/IconBio.png')}
              style={sharedStyles.goalIcon}
            />
            <View style={sharedStyles.goalInfoContainer}>
              <Text style={[sharedStyles.goalTitleText, Typography.Label]}>
                Biodiversity Hotspot
              </Text>
              <Text style={[sharedStyles.goalDesText, Typography.Label]}>
                {LanguageTranslation('ONBOARDING_SCREEN_FIVE_8', language[0])}
              </Text>
            </View>
          </View>

          <View style={sharedStyles.goalCard}>
            <Image
              source={require('../../assets/images/IconImpact.png')}
              style={sharedStyles.goalIcon}
            />
            <View style={sharedStyles.goalInfoContainer}>
              <Text style={[sharedStyles.goalTitleText, Typography.Label]}>
                Water Independence
              </Text>
              <Text style={[sharedStyles.goalDesText, Typography.Label]}>
                {LanguageTranslation('ONBOARDING_SCREEN_FIVE_10', language[0])}
              </Text>
            </View>
          </View>
        </View>

        <Button
          style={sharedStyles.goalButton}
          type='primary'
          label={LanguageTranslation('ONBOARDING_SCREEN_FIVE_11', language[0])}
          onPress={() => handlePress()}
        />
      </ScrollView>
    </Screen>
  );
};

export default OnboardingGoal;
