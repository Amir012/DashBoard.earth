import { useNavigation } from "@react-navigation/native";
import Welcome2 from "./components/Welcome2";
import { SafeAreaView } from "react-native";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

const Welcome2Screen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();

  const onContinue = () => {
    navigation.navigate("ChooseAuthentication");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Welcome2
        badgeValue2="7"
        titleText={
          LanguageTranslation("ONBOARDING_2_HEADER", language) ||
          "Earn tickets with each action you take."
        }
        subTitleText={
          LanguageTranslation("ONBOARDING_2_SUBHEADER", language) ||
          "Every ticket gives you another chance to win weekly prizes."
        }
        continueButtonText="Continue"
        onContinue={onContinue}
      />
    </SafeAreaView>
  );
};

export default Welcome2Screen;
