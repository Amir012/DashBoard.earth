import { StoryObj } from "@storybook/react-native";
import { OnboardingFirstDefault } from "screens/OnboardingScreens/components/OnBoardingFirstVarients/OnboardingFirst_Default";

export default {
  title: "Onboarding/Screens",
};

export const OnboardingFirstStory: StoryObj<typeof OnboardingFirstDefault> = {
  name: "Onboarding First",
  render: () => (
    <OnboardingFirstDefault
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
