import { useNavigation } from "@react-navigation/native";
import Welcome1 from "./components/Welcome1";
import { SafeAreaView } from "react-native";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

const Welcome1Screen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();

  const onContinue = () => {
    navigation.navigate("Welcome2");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Welcome1
        firstDescriptionText={LanguageTranslation("ONBOARDING_1_BULLET_1", language)}
        secondDescriptionText={LanguageTranslation("ONBOARDING_1_BULLET_2", language)}
        thridDescriptionText={LanguageTranslation("ONBOARDING_1_BULLET_3", language)}
        continueButtonText={"Continue"}
        onContinue={onContinue}
      />
    </SafeAreaView>
  );
};

export default Welcome1Screen;
