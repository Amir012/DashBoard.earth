import { useNavigation } from "@react-navigation/native";
import OhmOnboarding1 from "../components/OhmOnboarding1";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

const OhmOnboarding1Screen = () => {
  const language = useRecoilState(LanguageData);
  const navigation = useNavigation<any>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    navigation.navigate("OhmOnboarding2Screen");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
    >
      <OhmOnboarding1
        bodyText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_1_BODY", language) ??
          "OhmConnect is a free service that rewards you for saving energy when it matters most to the grid and the environment."
        }
        continueText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_1_CTA", language) ??
          "Continue"
        }
        titleText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_1_HEADER", language) ??
          "Let’s get started."
        }
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default OhmOnboarding1Screen;
