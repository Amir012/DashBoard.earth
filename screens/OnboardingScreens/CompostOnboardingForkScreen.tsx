import { LanguageData, LoggedInUserEmail, LoggedInUserId } from "services/state";
import Fork from "../Tracking/components/Fork";
import { Progress } from "../Tracking/components/HeaderComponent";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
}

const CompostOnboardingForkScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateYes = () => {
    analyticsService.track({
      event: "MVP_question_screen_yes_clicked",
      userId: loggedInUserId,
    });
    ComposterAnalytics("Yes")
    navigation.navigate("CompostOnboardingYes1Screen");
  };
  const ComposterAnalytics=(Composter:any)=>{
    analyticsService.setCioUserProfile(loggedInUserId, {
      Composter: Composter || '',
      email: loggedInUserId,
    });
    analyticsService.setMixpanelUserProfile({
        Composter: Composter || '',
        email: loggedInUserId,
      });
  }
  const onNavigateNo = () => {
    analyticsService.track({
      event: "MVP_question_screen_no_clicked",
      userId: loggedInUserId,
    });
    ComposterAnalytics("No")
    navigation.navigate("CompostOnboardingNo1Screen");
  };

  const onNavigateNotSure = () => {
    analyticsService.track({
      event: "MVP_question_screen_sometimes_clicked",
      userId: loggedInUserId,
    });
    ComposterAnalytics("Sometimes")
    navigation.navigate("CompostOnboardingNo1Screen");
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <Fork
        onBackPress={onBackPress}
        titleText={LanguageTranslation("FORK_HEADER", language)}
        bodyText={LanguageTranslation("FORK_BODY", language)}
        noButtonText={LanguageTranslation("FORK_ANSWER_1", language)}
        yesButtonText={LanguageTranslation("FORK_ANSWER_2", language)}
        notSureButtonText={LanguageTranslation("FORK_ANSWER_3", language)}
        onYesPress={onNavigateYes}
        onNoButtonPress={onNavigateNo}
        onNoSurePress={onNavigateNotSure}
        headerProgress={Progress.firstStep}
        headerImageSource={require("../../assets/images/Fork_Image.png")}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingForkScreen;
