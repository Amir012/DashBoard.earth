import { StoryObj } from "@storybook/react-native";
import { OnboardingFirst } from "screens/OnboardingScreens/components/OnboardingFirst";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingFirstStory: StoryObj<typeof OnboardingFirst> = {
  name: "Onboarding First",
  render: () => (
    <OnboardingFirst
      firstExperiment={true}
      onboardingTitle={"Welcome!"}
      buttonCTA={"GET STARTED"}
      onCTAPress={() => {}}
      onNonResidentPress={() => {}}
      nonResidentText={"Don’t live in LA?"}
      signInButtonText={"Log in"}
      alreadyHaveAnAccountText={""}
      onSignInPress={() => {}}
      onboardingDescripton={"We’re on a mission to get you paid to adapt to climate change."}
    />
  ),
};
