import { LanguageTranslation } from "utils/LanguageData";
import ForkNext from "../Compost/Component/ForkNext";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "react-native-paper";

interface Props {
  navigation: any;
}

const EWasteOnboardingNoScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNavigateNext = () => {
    navigation.replace("CompostRoot", {
      screen: "Track",
    });
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <ForkNext
        onBackPress={onBackPress}
        onNextPress={onNavigateNext}
        bodyText1={LanguageTranslation("EWASTE_ONBOARDING_NO_BODY_1", language)}
        bodyText2={LanguageTranslation("EWASTE_ONBOARDING_NO_BODY_2", language)}
        headerImageSource={require("../../assets/images/EWaste-fork1.png")}
      />
    </SafeAreaView>
  );
};

export default EWasteOnboardingNoScreen;
