import React from "react";
import { OnboardingThird } from "../../../../screens/OnboardingScreens/components/OnboardingThird";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingThirdStory = {
  name: "Onboarding Third",
  render: () => (
    <OnboardingThird
      onBackPress={() => {}}
      onboardingTitle1Text={"In fact, 67% of Americans are feeling climate anxiety. "}
      onboardingTitle2Text={"That’s where we come in."}
      onNextPress={() => {}}
    />
  ),
};
