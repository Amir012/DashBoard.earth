import { StoryObj } from "@storybook/react-native";
import ForkNext from "screens/EWaste/components/ForkNext";

export default {
  title: "EWaste/Screens",
};

export const ForkNextStory: StoryObj<typeof ForkNext> = {
  name: "Fork Next",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="Great! You’re helping LA County when you keep electronics out of the landfill and prevent toxic materials from leaching into the environment."
      bodyText2="Let’s find a good place to drop off your e-waste and earn sprouts!"
    />
  ),
};
