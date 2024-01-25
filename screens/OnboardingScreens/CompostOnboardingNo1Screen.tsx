import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Compost/Component/ForkNext";
import { Progress } from "../Compost/Component/HeaderComponent";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

interface Props {
  navigation: any;
}

const CompostOnboardingNo1Screen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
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
        bodyText1={LanguageTranslation("ONBOARDING_NO_1_HEADER", language)}
        bodyText2={LanguageTranslation("ONBOARDING_NO_1_BODY", language)}
        headerImageSource={require("../../assets/images/Fork_Image5.png")}
        headerProgress={Progress.secondStep}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingNo1Screen;
