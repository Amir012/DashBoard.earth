import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analyticsService } from "services/analytics";
import { OnboardingForth } from "./components/OnboardingForth";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "react-native-paper";

interface Props {
  navigation: any;
}

const OnboardingForthScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const handleNavigation = () => {
    analyticsService.track({
      event: "clicked_next_app_overview_screen",
    });
    navigation.navigate("BetaSocialSignUp");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <OnboardingForth
        onBackPress={onBackPress}
        onboardingHeader1Text={LanguageTranslation(
          "ONBOARDING_SCREEN_3_BODY_1",
          language
        )}
        onboardingHeader2Text={LanguageTranslation(
          "ONBOARDING_SCREEN_3_BODY_2",
          language
        )}
        onNextPress={handleNavigation}
      />
    </SafeAreaView>
  );
};

export { OnboardingForthScreen };
