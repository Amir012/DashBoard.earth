import { AppsFlyer } from "constants/AppsFlyer";
import { useSegment } from "hooks/useSegment";
import React, { useEffect } from "react";
import { useRecoilValue } from "recoil";
import { analytics, analyticsService } from "services/analytics";
import { remoteConfigService } from "services/remoteConfig";
import { LanguageData } from "services/state";
import { storageService } from "services/storage";
import { LanguageTranslation } from "utils/LanguageData";
import { OnboardingFirstVarient_A } from "./components/OnBoardingFirstVarients/OnboardingFirstVarient_A";
import { OnboardingFirstVarient_B } from "./components/OnBoardingFirstVarients/OnboardingFirstVarient_B";
import { OnboardingFirstVarient_C } from "./components/OnBoardingFirstVarients/OnboardingFirstVarient_C";
import { OnboardingFirstDefault } from "./components/OnBoardingFirstVarients/OnboardingFirst_Default";

interface Props {
  navigation: any;
}

const OnboardingFirstScreen = ({ navigation }: Props) => {
  const secondExperiment = remoteConfigService.getString("SPLASHSCREEN");
  const language = useRecoilValue(LanguageData);

  const { Segment } = useSegment();

  const handleNavigation = () => {
    const eventName = "get_started_clicked";
    AppsFlyer(`af_${eventName}`, {});
    analyticsService.track({
      event: eventName,
    });

    navigation.navigate("Onboarding2");
  };
  useEffect(() => {
    if (secondExperiment?.length && secondExperiment.length > 0) {
      handleVarient();
    }
  }, [secondExperiment]);

  const handleVarient = async () => {
    const userId = await storageService.getUserId();

    analyticsService.track({
      event: "firebase_varient",
      eventProperties: { varient: secondExperiment },
      userId: userId ?? "unknown",
    });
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
  let renderedComponent;

  if (secondExperiment === "D") {
    renderedComponent = (
      <OnboardingFirstDefault
        onboardingTitle=""
        buttonCTA={
          LanguageTranslation("SPLASH_SCREEN_CTA_DD", language) ?? "Get Started"
        }
        onCTAPress={handleNavigation}
        onNonResidentPress={handleNonResident}
        nonResidentText={LanguageTranslation(
          "SPLASH_SCREEN_NOT_AN_LA_RESIDENT_AA",
          language
        )}
        signInButtonText={LanguageTranslation(
          "SPLASH_SCREEN_LOG_IN_AA",
          language
        )}
        alreadyHaveAnAccountText={LanguageTranslation(
          "SPLASH_SCREEN_ALREADY_HAVE_AN_ACCOUNT_AA",
          language
        )}
        onSignInPress={handleSignIn}
        onboardingDescripton={LanguageTranslation(
          "SPLASH_SCREEN_BODY_DD",
          language
        )}
      />
    );
  } else if (secondExperiment === "A") {
    renderedComponent = (
      <OnboardingFirstVarient_A
        onboardingTitle=""
        buttonCTA={LanguageTranslation("SPLASH_SCREEN_CTA_AA", language)}
        onCTAPress={handleNavigation}
        onNonResidentPress={handleNonResident}
        nonResidentText={LanguageTranslation(
          "SPLASH_SCREEN_NOT_AN_LA_RESIDENT_AA",
          language
        )}
        signInButtonText={LanguageTranslation(
          "SPLASH_SCREEN_LOG_IN_AA",
          language
        )}
        alreadyHaveAnAccountText={LanguageTranslation(
          "SPLASH_SCREEN_ALREADY_HAVE_AN_ACCOUNT_AA",
          language
        )}
        onSignInPress={handleSignIn}
        onboardingDescripton={LanguageTranslation(
          "SPLASH_SCREEN_BODY_AA",
          language
        )}
      />
    );
  } else if (secondExperiment === "B") {
    renderedComponent = (
      <OnboardingFirstVarient_B
        onboardingTitle=""
        buttonCTA={LanguageTranslation("SPLASH_SCREEN_CTA_BB", language)}
        onCTAPress={handleNavigation}
        onNonResidentPress={handleNonResident}
        nonResidentText={LanguageTranslation(
          "SPLASH_SCREEN_NOT_AN_LA_RESIDENT_AA",
          language
        )}
        signInButtonText={LanguageTranslation(
          "SPLASH_SCREEN_LOG_IN_AA",
          language
        )}
        alreadyHaveAnAccountText={LanguageTranslation(
          "SPLASH_SCREEN_ALREADY_HAVE_AN_ACCOUNT_AA",
          language
        )}
        onSignInPress={handleSignIn}
        onboardingDescripton={LanguageTranslation(
          "SPLASH_SCREEN_BODY_BB",
          language
        )}
      />
    );
  } else if (secondExperiment === "C") {
    renderedComponent = (
      <OnboardingFirstVarient_C
        onboardingTitle=""
        buttonCTA={LanguageTranslation("SPLASH_SCREEN_CTA_CC", language)}
        onCTAPress={handleNavigation}
        onNonResidentPress={handleNonResident}
        nonResidentText={LanguageTranslation(
          "SPLASH_SCREEN_NOT_AN_LA_RESIDENT_AA",
          language
        )}
        signInButtonText={LanguageTranslation(
          "SPLASH_SCREEN_LOG_IN_AA",
          language
        )}
        alreadyHaveAnAccountText={LanguageTranslation(
          "SPLASH_SCREEN_ALREADY_HAVE_AN_ACCOUNT_AA",
          language
        )}
        onSignInPress={handleSignIn}
        onboardingDescripton={LanguageTranslation(
          "SPLASH_SCREEN_BODY_CC",
          language
        )}
      />
    );
  } else {
    renderedComponent = (
      <OnboardingFirstVarient_B
        onboardingTitle=""
        buttonCTA={
          LanguageTranslation("SPLASH_SCREEN_CTA_BB", language) ?? "Get Started"
        }
        onCTAPress={handleNavigation}
        onNonResidentPress={handleNonResident}
        nonResidentText={
          LanguageTranslation(
            "SPLASH_SCREEN_NOT_AN_LA_RESIDENT_AA",
            language
          ) ?? "Not an LA resident?"
        }
        signInButtonText={
          LanguageTranslation("SPLASH_SCREEN_LOG_IN_AA", language) ?? "Log in"
        }
        alreadyHaveAnAccountText={LanguageTranslation(
          "SPLASH_SCREEN_ALREADY_HAVE_AN_ACCOUNT_AA",
          language
        )}
        onSignInPress={handleSignIn}
        onboardingDescripton={LanguageTranslation(
          "SPLASH_SCREEN_BODY_BB",
          language
        )}
      />
    );
  }
  return <>{renderedComponent}</>;
};

export { OnboardingFirstScreen };
