import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, ImageBackground, Dimensions } from 'react-native';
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
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'Onboarding1'>;
}

const OnboardingFirstScreen: React.FC<Props> = ({ navigation }) => {
  const { Segment } = useSegment();
  const [languageSelection, setLanguageSelection] = useState(false);
  const language = useRecoilValue(LanguageData);

  const handleGetStarted = useCallback(() => {
    analytics.track('Clicked signup or signin', {
      buttonClicked: 'SignUp',
    });
    Segment.trackWithProperties('Clicked signup or signin', {
      buttonClicked: 'SignUp',
    });
    navigation.navigate('SignUp');
  }, []);

  const handleSignIn = useCallback(() => {
    analytics.track('Clicked signup or signin', {
      buttonClicked: 'SignIn',
    });
    Segment.trackWithProperties('Clicked signup or signin', {
      buttonClicked: 'SignIn',
    });
    navigation.navigate('SignIn');
  }, []);

  const handlePressBack = () => {
    //Doing nothing for the time being
  };
  const handleLanguage = () => {
    setLanguageSelection(true);
  };

  return (
    <ImageBackground
      style={styles.LaFirstScreenBackImg}
      resizeMode={'cover'}
      source={require('../../assets/images/getStartedBackground.png')}
    >
      <ScrollView bounces={false} style={{ marginTop: 32 }}>
        <View style={{ marginHorizontal: 26, marginTop: 20 }}>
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
        <View
          style={{
            justifyContent: 'flex-end',
            height: Dimensions.get('screen').height - 130,
          }}
        >
          <TitleText style={styles.LaFirstScreenTitle}>
            {LanguageTranslation('ONBOARDING_SCREEN_TWO', language)}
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
      </ScrollView>
    </ImageBackground>
  );
};
export default OnboardingFirstScreen;
