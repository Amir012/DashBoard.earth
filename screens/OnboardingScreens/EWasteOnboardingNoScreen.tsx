import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Tracking/components/ForkNext";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
}

const EWasteOnboardingNoScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "clicked_next_ewaste_LAonboarding",
      userId: loggedInUserId,
    });
    navigation.replace("TrackingRoot", {
      screen: "Track",
      params: {
        screen: "TrackingHome",
        params: {
          openActionSheet: true,
        },
      },
    });
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        bodyText1={LanguageTranslation("EWASTE_ONBOARDING_NO_BODY_1", language)}
        bodyText2={LanguageTranslation("EWASTE_ONBOARDING_NO_BODY_2", language)}
        headerImageSource={require("../../assets/images/EWaste-fork1.png")}
      />
    </SafeAreaView>
  );
};

export default EWasteOnboardingNoScreen;
