import React, { useEffect } from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { OnboardingFirstDefault } from "./components/OnBoardingFirstVarients/OnboardingFirst_Default";
import { remoteConfigService } from "services/remoteConfig";
import { OnboardingFirstVarient_A } from "./components/OnBoardingFirstVarients/OnboardingFirstVarient_A";
import { OnboardingFirstVarient_B } from "./components/OnBoardingFirstVarients/OnboardingFirstVarient_B";
import { OnboardingFirstVarient_C } from "./components/OnBoardingFirstVarients/OnboardingFirstVarient_C";
import { storageService } from "services/storage";
import Colors from "constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  navigation: any;
}

const OnboardingFirstScreen = ({ navigation }: Props) => {
  const secondExperiment = remoteConfigService.getString("SPLASHSCREEN");
  const language = useRecoilValue(LanguageData);

  const { Segment } = useSegment();

  const handleNavigation = () => {
    analyticsService.track({
      event: "get_started_clicked",
    });
    navigation.navigate("Onboarding2");
  };
  useEffect(() => {
    if (secondExperiment?.length > 0) {
      handleVarient();
    }
  }, [secondExperiment]);

  const handleVarient = async () => {
    const userId = await storageService.getUserId();
    analyticsService.track({
      event: "firebase_varient",
      eventProperties: { varient: secondExperiment },
      userId,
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

  console.log("secondExperiment", secondExperiment);
  if (secondExperiment === "D") {
    renderedComponent = (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.white }}
        edges={["top"]}
      >
        <OnboardingFirstDefault
          onboardingTitle=""
          buttonCTA={LanguageTranslation("SPLASH_SCREEN_CTA_DD", language)}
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
      </SafeAreaView>
    );
  } else if (secondExperiment === "A") {
    renderedComponent = (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.white }}
        edges={["top"]}
      >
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
      </SafeAreaView>
    );
  } else if (secondExperiment === "B") {
    renderedComponent = (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.white }}
        edges={["top"]}
      >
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
      </SafeAreaView>
    );
  } else if (secondExperiment === "C") {
    renderedComponent = (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.white }}
        edges={["top"]}
      >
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
      </SafeAreaView>
    );
  } else {
    renderedComponent = (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: Colors.white }}
        edges={["top"]}
      >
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
      </SafeAreaView>
    );
  }
  return <>{renderedComponent}</>;
};

export { OnboardingFirstScreen };
