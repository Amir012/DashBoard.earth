import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Components/NextFork";
import { Progress } from "../Components/HeaderComponent";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

interface Props {
  navigation: any;
}

const CompostOnboardingYes1Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={()=>{}}
        onNextPress={()=>{}}
        titleText={LanguageTranslation("ONBOARDING_YES_1_HEADER", language)}
        bodyText1={LanguageTranslation("ONBOARDING_YES_1_BODY", language)}
        headerImageSource={require("../../assets/images/Fork_Image5.png")}
        ButtonText={LanguageTranslation("", language)||"Continue"}
        headerProgress={Progress.secondStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingYes1Screen;
