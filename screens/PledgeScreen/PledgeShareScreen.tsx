import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
} from "react-native";
import { styles } from "./styles";
import Button from "components/Button";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';

interface Props {
  route: any;
  navigation: any
}

const PledgeShareScreen: React.FC<Props> = ({ route, navigation }) => {
  const { Segment } = useSegment();
  const { stepData, url, data, imageURlIS, trackName } = route?.params;
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const title = LanguageTranslation("PLEDGE_SOCIAL_SHARE_TEXT", language);

  const handlePledgeComplete = () => {
    navigation.pop();
    navigation.pop();
  };
  const handleAnalytics = () => {
    analytics.track('Started pledge share', {
      trackName: trackName,
      actionTitle: stepData?.action?.localeStrings?.title,
    });
    Segment?.cio?.track(loggedInUserId,{name: 'Started pledge share', data:{
      trackName: trackName,
      actionTitle: stepData?.action?.localeStrings?.title,
    }});
  }
  const handlePledgeScreen = async () => {
    handleAnalytics()
    // let urlIS = url;
    // const imageTmp = await ImageManipulator.manipulateAsync(`${imageURlIS}`);
    // Sharing.shareAsync(imageTmp?.uri,{
    //   dialogTitle: 'MyWater data',
    // });

    await Share.share(
      {
        title: `${title}`,
        message: `${title}\n${url}`,
      },
      {
        dialogTitle: "Share TagWag App",
        excludedActivityTypes: [],
      }
    );

  };
  return (
    <View style={styles.pledgeSuccessMain}>
      <ScrollView
        style={styles.pledgeSuccessScroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text style={styles.pledgeTitle}>{LanguageTranslation('PLEDGE_CONFIRMATION_HEADER', language)}</Text>
        <Image
          resizeMode="contain"
          style={styles.pledgeSuccessImg}
          source={require("../../assets/images/raiseHand.png")}
        />
        <Text style={styles.thankyouTextOne}>
          {stepData?.localeStrings?.richCompletionConfirmation}
        </Text>
      </ScrollView>
      <Button
        onPress={handlePledgeScreen}
        label={LanguageTranslation('PLEDGE_SHARE_BUTTON', language)}
        style={styles.pledgeBtn}
      />
      <TouchableOpacity
        onPress={handlePledgeComplete}
        style={styles.pledgeSkipBtn}
      >
        <Text style={styles.pledgeSkipBtnText}>
          {LanguageTranslation('SKIP_SHARE_BUTTON', language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default PledgeShareScreen;
