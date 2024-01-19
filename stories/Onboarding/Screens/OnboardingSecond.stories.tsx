import { StoryObj } from "@storybook/react-native";
import { OnboardingSecond } from "screens/OnboardingScreens/components/OnboardingSecond";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingSecondStory: StoryObj<typeof OnboardingSecond> = {
  name: "Onboarding Second",
  render: () => (
    <OnboardingSecond
      onBackPress={() => {}}
      onNextPress={() => {}}
    />
  ),
};
