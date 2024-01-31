import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analyticsService } from "services/analytics";
import { OnboardingForth } from "./components/OnboardingForth";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "react-native-paper";
import { OnboardingFifth } from "./components/OnboardingFifth";

interface Props {
  navigation: any;
}

const OnboardingFifthScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  };

  const handleNavigation = () => {
    analyticsService.track({
      event: "clicked_CTA_detailed_app_overview_screen",
    });
    navigation.navigate("BetaSocialSignUp");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <OnboardingFifth
        onBackPress={onBackPress}
        onGetStartedPress={handleNavigation}
        titleText={LanguageTranslation("WELCOME_HEADER", language)}
        firstItemText={LanguageTranslation("WELCOME_LIST_1", language)}
        secondItemText={LanguageTranslation("WELCOME_LIST_2", language)}
        thirdItemText={LanguageTranslation("WELCOME_LIST_3", language)}
        getStartedButtonText={LanguageTranslation("WELCOME_CTA", language)}
      />
    </SafeAreaView>
  );
};

export { OnboardingFifthScreen };
