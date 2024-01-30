import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Compost/Component/ForkNext";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "react-native-paper";

interface Props {
  navigation: any;
}

const EWasteOnboardingYesScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    navigation.navigate("EWasteActionScreen", {onboardingFlow: true});
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        bodyText1={LanguageTranslation("EWASTE_ONBOARDING_YES_BODY_1", language)}
        bodyText2={LanguageTranslation("EWASTE_ONBOARDING_YES_BODY_2", language)}
        headerImageSource={require("../../assets/images/EWaste-fork1.png")}
      />
    </SafeAreaView>
  );
};

export default EWasteOnboardingYesScreen;
