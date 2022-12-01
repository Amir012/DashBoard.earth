import React, { useCallback } from 'react';
import { ScrollView, View, Image } from 'react-native';
import Header from 'components/Header';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import { images } from 'assets/images';
import Markdown from 'react-native-markdown-renderer';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { FromYouTab, userActionState } from '../../services/state';
import Screen from 'components/Screen';
import { GreatJobOverlayMdStyles, styles } from './styles';

interface Props {
  route: any;
  navigation: any;
}

const GreatJobOverlay: React.FC<Props> = ({ navigation, route }) => {
  const setUserAction = useSetRecoilState(userActionState);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const fromYouTab = useRecoilValue(FromYouTab);
  let data, trackId: any, orgId: any;
  if (route?.params) {
    data = route?.params?.actionData;
    trackId = route?.params?.trackId;
    orgId = route?.params?.orgId;
  }

  const handleGetStarted = useCallback(() => {
    if (trackId || fromYouTab) {
      setUserAction(true);
      if (fromYouTab) {
        navigation.goBack();
        setFromYouTab(false);
      } else {
        navigation.navigate('ProgramsDetail', { trackId, orgId });
      }
    } else {
      setUserAction(true);
      navigation.navigate('ProgramDiscoveryList');
    }
  }, []);

  return (
    <Screen style={styles.greatJobOverlayBackground}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
        contentContainerStyle={styles.greatJobOverlayContainer}
      >
        <Header
          title="Great Job!"
          containerStyle={styles.greatJobOverlayHeader}
          titleStyle={styles.greatJobOverlayHeaderTitle}
        />
        <View style={styles.greatJobOverlayContent}>
          <Image source={images.onboarding4} />
          <Markdown style={GreatJobOverlayMdStyles}>
            {data?.localeStrings?.completionRichText ||
              `1.Making LA seven degrees cooler
            \n2.Securing a safe and abundant local water supply
            \n3.Safeguarding LA’s status as a biodiversity hotspot
            \n4.Diverting 95% of all landfill waste`}
          </Markdown>
          <View style={styles.greatJobOverlayBottomContent}>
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

export default GreatJobOverlay;
