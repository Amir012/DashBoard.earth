import { LanguageData, LoggedInUserId } from "services/state";
import Fork from "../Tracking/components/Fork";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
}

const EWasteOnboardingForkScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateYes = () => {
    analyticsService.track({
      event: "clicked_ewaste_fork_yes",
      userId: loggedInUserId,
    });
    
    navigation.navigate("EWasteOnboardingYesScreen");
  };

  const onNavigateNo = () => {
    analyticsService.track({
      event: "clicked_ewaste_fork_no",
      userId: loggedInUserId,
    });
    navigation.navigate("EWasteOnboardingNoScreen");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <Fork
        onBackPress={onBackPress}
        titleText={LanguageTranslation("EWASTE_ONBOARDING_FORK_HEADER", language)}
        bodyText={LanguageTranslation("EWASTE_ONBOARDING_FORK_BODY", language)}
        noButtonText={LanguageTranslation("EWASTE_ONBOARDING_FORK_NO", language)}
        yesButtonText={LanguageTranslation("EWASTE_ONBOARDING_FORK_YES", language)}
        notSureButtonText={LanguageTranslation("EWASTE_ONBOARDING_FORK_MAYBE", language)}
        onYesPress={onNavigateYes}
        onNoButtonPress={onNavigateNo}
        onNoSurePress={onNavigateNo}
        headerImageSource={require("../../assets/images/EWaste-fork.png")}
      />
    </SafeAreaView>
  );
};

export default EWasteOnboardingForkScreen;
