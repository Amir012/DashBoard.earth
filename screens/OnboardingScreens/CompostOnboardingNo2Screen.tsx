import { SafeAreaView } from "react-native-safe-area-context";
import ForkNext from "../Tracking/components/ForkNext";
import { Progress } from "../Tracking/components/HeaderComponent";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
}

const CompostOnboardingNo2Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    analyticsService.track({
      event: "MVP_no_flow_arrow_2_clicked",
      userId: loggedInUserId,
    });
    navigation.navigate("CompostOnboardingNo3Screen");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        bodyText1={LanguageTranslation("ONBOARDING_NO_BODY_1", language)}
        bodyText2={LanguageTranslation("ONBOARDING_NO_BODY_2", language)}
        headerImageSource={require("../../assets/images/Fork_Image3.png")}
        headerProgress={Progress.thirdStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingNo2Screen;
function useMutation(ADD_USER_TO_PROGRAM: any): [any] {
  throw new Error("Function not implemented.");
}
