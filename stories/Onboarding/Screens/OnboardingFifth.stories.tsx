import { StoryObj } from "@storybook/react-native";
import { OnboardingFifth } from "screens/OnboardingScreens/components/OnboardingFifth";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingFifthStory: StoryObj<typeof OnboardingFifth> = {
  name: "Onboarding Fifth",
  render: () => (
    <OnboardingFifth
      onBackPress={() => {}}
      onGetStartedPress={() => {}}
      titleText="We’re starting with rewarding you for compost and e-waste:"
      firstItemText="This week’s prize is dinner for 2 at Sage Vegan Bistro"
      secondItemText="Log your climate actions to earn sprouts. Each sprout enters your into our weekly giveaway."
      thirdItemText="Not composting or recycling your e-waste yet? We’ll show you how!"
      getStartedButtonText="Get Started"
    />
  ),
};
