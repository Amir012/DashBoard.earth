import { LanguageTranslation } from "utils/LanguageData";
import OhmOnboarding2 from "../components/OhmOnboarding2";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "../../../services/analytics";
const OhmOnboarding2Screen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_2",
      userId: loggedInUserId,
    });
    navigation.navigate("OhmOnboarding3Screen");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <OhmOnboarding2
        bodyText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_2_BODY", language) ??
          "Link your SCE or SDG&E account so that OhmConnect can help you reduce your energy usage through alerts and smart home integrations during peak hours."
        }
        language={language}
        continueText={LanguageTranslation("OHMCONNECT_ONBOARDING_1_CTA", language) ?? "Continue"}
        titleText={LanguageTranslation("OHMCONNECT_ONBOARDING_2_HEADER", language) ?? "How it works"}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default OhmOnboarding2Screen;
