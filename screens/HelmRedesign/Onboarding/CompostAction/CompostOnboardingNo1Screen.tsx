import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Components/NextFork";
import { Progress } from "../Components/HeaderComponent";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
}

const CompostOnboardingNo1Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "MVP_no_flow_arrow_1_clicked",
      userId: loggedInUserId,
    });
    navigation.navigate("CompostOnboardingNo2Screen");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        ButtonText={LanguageTranslation("", language)||"Continue"}
        titleText={LanguageTranslation("ONBOARDING_NO_1_HEADER", language)}
        bodyText1={LanguageTranslation("ONBOARDING_NO_1_BODY", language)}
        headerImageSource={require("../../../../assets/images/Fork_Image5.png")}
        headerProgress={Progress.secondStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingNo1Screen;
