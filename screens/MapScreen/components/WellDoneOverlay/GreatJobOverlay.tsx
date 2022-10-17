import React, { useCallback } from 'react';
import { ScrollView, View, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from 'components/Header';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import { RouteProp } from '@react-navigation/native';
import { images } from 'assets/images';
import { ParamList } from 'navigation/tabs/types';
import { StackNavigationProp } from '@react-navigation/stack';
import Markdown from 'react-native-markdown-renderer';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { FromYouTab, userActionState } from '../../../../services/state';
import Screen from 'components/Screen';
import Typography from 'constants/Typography';

interface Props {
  route: RouteProp<ParamList, 'GreatJobOverlay'>;
  navigation: StackNavigationProp<ParamList, 'GreatJobOverlay'>;
}

const GreatJobOverlay: React.FC<Props> = ({ navigation, route }) => {
  const setUserAction = useSetRecoilState(userActionState);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const fromYouTab = useRecoilValue(FromYouTab);
  let data, trackId, orgId;
  if (route?.params) {
    data = route?.params?.actionData;
    trackId = route?.params?.trackId;
    orgId = route?.params?.orgId;
  }

  const handleGetStarted = useCallback(() => {
    if (trackId || fromYouTab) {
      setUserAction(true);
      if(fromYouTab){
        navigation.goBack();
        setFromYouTab(false);
      }else{
        navigation.navigate('ProgramsDetail', { trackId, orgId });
      }
    } else {
      setUserAction(true);
      navigation.navigate('ProgramDiscoveryList');
    }
  }, []);

  return (
    <Screen style={styles.background}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
        contentContainerStyle={styles.container}
      >
        <Header
          title="Great Job!"
          containerStyle={styles.header}
          titleStyle={[styles.headerTitle, Typography.HeadingMedium]}
        />
        <View style={styles.content}>
          <Image source={images.onboarding4} />
          <Markdown style={mdStyles}>
            {data?.localeStrings?.completionRichText ||
              `1.Making LA seven degrees cooler
            \n2.Securing a safe and abundant local water supply
            \n3.Safeguarding LA’s status as a biodiversity hotspot
            \n4.Diverting 95% of all landfill waste`}
          </Markdown>
          <View style={styles.bottomContent}>
            <Button
              style={{ backgroundColor: Colors.lightGreen }}
              label="take another action"
              onPress={handleGetStarted}
            />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
};

const mdStyles = StyleSheet.create({
  heading1: {
    flex: 1,
    ...Typography.HeadingSmall,
    textAlign: 'center',
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  heading2: {
    flex: 1,
    ...Typography.HeadingSmall,
    textAlign: 'center',
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  heading3: {
    fontSize: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    fontWeight: 'bold',
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  text: {
    ...Typography.Bodyregular,
    paddingHorizontal: 30,
    color: Colors.primaryGround900,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});

const styles = StyleSheet.create({
  header: {
    marginTop: 25,
  },
  background: {
    backgroundColor: Colors.lightGround400,
  },
  container: {
    flexGrow: 1,
    paddingVertical: 40,
    justifyContent: 'center',
    backgroundColor: Colors.warmNeutralGround,
  },
  headerTitle: {
    color: Colors.primaryGround900,
  },
  signInText: {
    fontSize: 18,
    color: Colors.black,
    marginLeft: 45,
    marginRight: 45,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
  },
  bottomContent: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: 25,
  },
  onboardingText: {
    textAlign: 'center',
    fontSize: 25,
    lineHeight: 35,
    padding: 25,
    color: Colors.textColor,
    textTransform: 'none',
  },
});

export default GreatJobOverlay;
