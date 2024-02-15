import React from "react";
import { OnboardingFirstDefault } from "../../../../screens/OnboardingScreens/components/OnBoardingFirstVarients/OnboardingFirst_Default";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingFirstStory = {
  name: "Onboarding First",
  render: () => (
    <OnboardingFirstDefault
      onboardingTitle={"Welcome to Climate Action Rewards!"}
      buttonCTA={"GET STARTED"}
      onCTAPress={() => {}}
      onNonResidentPress={() => {}}
      nonResidentText={"Don’t live in LA?"}
      signInButtonText={"Log in"}
      alreadyHaveAnAccountText={""}
      onSignInPress={() => {}}
      onboardingDescripton={"Take climate action. Earn rewards!"}
    />
  ),
};
