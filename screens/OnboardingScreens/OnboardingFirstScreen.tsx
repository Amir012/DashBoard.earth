import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { remoteConfigService } from "services/remoteConfig";
import { OnboardingFirst } from "./components/OnboardingFirst";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

interface Props {
  navigation: any;
}

const OnboardingFirstScreen = ({ navigation }: Props) => {
  const language = useRecoilValue(LanguageData);
  const firstExperiment = remoteConfigService.getBoolean("experiment_1");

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
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <OnboardingFirst
        firstExperiment={firstExperiment}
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
        onboardingDescripton={
          (firstExperiment
            ? LanguageTranslation("SPLASH_SCREEN_BODY", language)
            : LanguageTranslation("SPLASH_SCREENBODYB", language)) ||
          "We’re on a mission to get you paid to adapt to climate change."
        }
      />
    </SafeAreaView>
  );
};

export { OnboardingFirstScreen };
