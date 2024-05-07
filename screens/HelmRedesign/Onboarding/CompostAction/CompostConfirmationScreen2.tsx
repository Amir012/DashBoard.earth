import ForkNext from "../Components/NextFork";
import { Progress } from "../Components/HeaderComponent";
import { useRecoilValue } from "recoil";
import {
  LanguageData,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

interface Props {
  navigation: any;
}

const CompostOnboardingYes2Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        loading={false}
        onBackPress={()=>{}}
        onNextPress={()=>{}}
        bodyText1={LanguageTranslation("ONBOARDING_YES_2_BODY_P1", language)}
        bodyText2={LanguageTranslation("ONBOARDING_YES_2_BODY_P2", language)}
        headerImageSource={require("../../assets/images/Fork_Image3.png")}
        headerProgress={Progress.thirdStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingYes2Screen;
