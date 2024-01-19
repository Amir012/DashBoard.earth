import { StoryObj } from "@storybook/react-native";
import { OnboardingForth } from "screens/OnboardingScreens/components/OnboardingForth";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingForthStory: StoryObj<typeof OnboardingForth> = {
  name: "Onboarding Forth",
  render: () => (
    <OnboardingForth
      onBackPress={() => {}}
      onboardingHeader1Text={"We’re helping Angelenos log their climate actions, track their impact, and earn rewards."}
      onboardingHeader2Text={"Join us!"}
      onNextPress={() => {}}
    />
  ),
};
