import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Compost/Component/ForkNext";
import { Progress } from "../Compost/Component/HeaderComponent";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "react-native-paper";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
}

const CompostOnboardingYes1Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "MVP_yes_flow_arrow_1_clicked",
      userId: loggedInUserId,
    });
    navigation.navigate("CompostOnboardingYes2Screen");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        titleText={LanguageTranslation("ONBOARDING_YES_1_HEADER", language)}
        bodyText1={LanguageTranslation("ONBOARDING_YES_1_BODY", language)}
        headerImageSource={require("../../assets/images/Fork_Image5.png")}
        headerProgress={Progress.secondStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingYes1Screen;
