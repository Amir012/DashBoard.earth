import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Compost/Component/ForkNext";
import { Progress } from "../Compost/Component/HeaderComponent";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "react-native-paper";

interface Props {
  navigation: any;
}

const CompostOnboardingYes1Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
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
        bodyText1={LanguageTranslation("ONBOARDING_YES_1_BODY", language)}
        headerImageSource={require("../../assets/images/Fork_Image5.png")}
        headerProgress={Progress.secondStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingYes1Screen;
