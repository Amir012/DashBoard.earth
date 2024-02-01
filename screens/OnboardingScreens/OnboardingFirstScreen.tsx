import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { OnboardingFirst } from "./components/OnboardingFirst";

interface Props {
  navigation: any;
}

const OnboardingFirstScreen = ({ navigation }: Props) => {
  const language = useRecoilValue(LanguageData);

  const { Segment } = useSegment();

  const handleNavigation = () => {
    analyticsService.track({
      event: "get_started_clicked",
    });
    navigation.navigate("Onboarding2");
  };

  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };

  const handleSignIn = () => {
    analyticsService.track({ event: "onboarding_sign_in_clicked", userId: "" });
    navigation.navigate("CompostSignInScreen");
  };

  return (
    <OnboardingFirst
      onboardingTitle={
        LanguageTranslation("SPLASH_SCREEN_HEADER", language) || "Welcome!"
      }
      buttonCTA={LanguageTranslation("SPLASH_SCREEN_CTA", language)}
      onCTAPress={handleNavigation}
      onNonResidentPress={handleNonResident}
      nonResidentText={LanguageTranslation(
        "ENTRY_NOT_AN_LA_RESIDENT",
        language
      )}
      signInButtonText={LanguageTranslation("ENTRY_LOG_IN", language)}
      alreadyHaveAnAccountText={LanguageTranslation(
        "ENTRY_ALREADY_HAVE_AN_ACCOUNT",
        language
      )}
      onSignInPress={handleSignIn}
      onboardingDescripton={LanguageTranslation("SPLASH_SCREEN_BODY", language)}
    />
  );
};

export { OnboardingFirstScreen };
