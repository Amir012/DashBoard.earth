import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Share,
  Platform,
} from "react-native";
import { mdStyles, styles } from "./styles";
import Button from "components/Button";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import MarkDown from "components/MarkDown";

interface Props {
  route: any;
  navigation: any;
}

const PledgeShareScreen: React.FC<Props> = ({ route, navigation }) => {
  const { Segment } = useSegment();
  const { stepData, url, data, imageURlIS, trackName } = route?.params;
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const title: any = stepData?.localeStrings?.notificationText
    ? stepData?.localeStrings?.notificationText
    : LanguageTranslation("PLEDGE_SOCIAL_SHARE_TEXT", language);

  const handlePledgeComplete = () => {
    navigation.pop();
    navigation.pop();
  };
  const handleAnalytics = () => {
    analytics.track("action_item_shared", {
      action_name: data?.action?.name,
      action_title: data?.action?.localeStrings?.title,
      action_item_type: stepData?.itemType?.name,
      action_item_title: stepData?.name,
      track_name: data?.track?.name,
      track_owner: data?.track?.owner?.displayName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "action_item_shared",
      data: {
        action_name: data?.action?.name,
        action_title: data?.action?.localeStrings?.title,
        action_item_type: stepData?.itemType?.name,
        action_item_title: stepData?.name,
        track_name: data?.track?.name,
        track_owner: data?.track?.owner?.displayName,
      },
    });
  };

  const handlePledgeScreen = async () => {
    handleAnalytics();
    if (Platform.OS === "ios") {
      Share.share({
        title: `${title}`,
        message: `${title}`,
        url,
      });
    } else {
      Share.share({
        message: `${title}\n${url}`,
        url,
      });
    }
  };
  return (
    <View style={styles.pledgeSuccessMain}>
      <ScrollView
        style={styles.pledgeSuccessScroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text style={styles.pledgeTitle}>
          {LanguageTranslation("PLEDGE_CONFIRMATION_HEADER", language)}
        </Text>
        <Image
          resizeMode="contain"
          style={styles.pledgeSuccessImg}
          source={require("../../assets/images/raiseHand.png")}
        />
        <View style={{paddingHorizontal: 26}}>
          <MarkDown
            description={
              stepData?.localeStrings?.richCompletionConfirmation ?? ""
            }
          />
        </View>
      </ScrollView>
      <Button
        onPress={handlePledgeScreen}
        label={LanguageTranslation("PLEDGE_SHARE_BUTTON", language)}
        style={styles.pledgeBtn}
      />
      <TouchableOpacity
        onPress={handlePledgeComplete}
        style={styles.pledgeSkipBtn}
      >
        <Text style={styles.pledgeSkipBtnText}>
          {LanguageTranslation("SKIP_SHARE_BUTTON", language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default PledgeShareScreen;
