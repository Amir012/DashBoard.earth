import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analyticsService } from "services/analytics";
import { OnboardingThird } from "./components/OnboardingThird";

interface Props {
  navigation: any;
}

const OnboardingThirdScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  const onBackPress = () => {
    navigation.goBack();
  }

  const handleNavigation=()=>{
    analyticsService.track({
      event: "clicked_next_climate_anxiety_screen",
      userId: "",
    });
    navigation.navigate("Onboarding4")
  }

  return (
    <OnboardingThird
      onBackPress={onBackPress}
      onboardingTitle1Text={LanguageTranslation("ONBOARDING_SCREEN_2_BODY_1", language)}
      onboardingTitle2Text={LanguageTranslation("ONBOARDING_SCREEN_2_BODY_2", language)}
      onNextPress={handleNavigation}
    />
  );
};

export { OnboardingThirdScreen };
