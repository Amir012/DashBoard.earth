import { LanguageTranslation } from "utils/LanguageData";
import OhmOnboarding3 from "../components/OhmOnboarding3";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "../../../services/analytics";

const OhmOnboarding3Screen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_3",
      userId: loggedInUserId,
    });
    navigation.navigate("OhmConnectStepsScreen", {onboardingFlow: true});
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <OhmOnboarding3
        bodyText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_3_BODY", language) ??
          "Utility providers pay OhmConnect for those savings, and then OhmConnect passes along those payments to participants like you!"
        }
        continueText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_3_CTA", language) ??
          "Continue"
        }
        titleText={LanguageTranslation(
          "OHMCONNECT_ONBOARDING_3_HEADER",
          language
        ) ?? "How it works"}
        language={language}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default OhmOnboarding3Screen;
