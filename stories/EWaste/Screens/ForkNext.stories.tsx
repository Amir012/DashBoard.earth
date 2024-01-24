import { StoryObj } from "@storybook/react-native";
import ForkNext from "screens/Compost/Component/ForkNext";

export default {
  title: "EWaste/Screens",
};

export const ForkYesStory: StoryObj<typeof ForkNext> = {
  name: "Fork Yes",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="Great! You’re helping LA County when you keep electronics out of the landfill and prevent toxic materials from leaching into the environment."
      bodyText2="Let’s find a good place to drop off your e-waste and earn sprouts!"
      headerImageSource={require("../../../assets/images/EWaste-fork1.png")}
    />
  ),
};


export const ForkNextStory: StoryObj<typeof ForkNext> = {
  name: "Fork No",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="Keeping electronics out of the landfill prevents toxic materials from leaching into the environment."
      bodyText2="Next time you have any piled up, we'll help you find the right place to drop off your e-waste and earn rewards."
      headerImageSource={require("../../../assets/images/EWaste-fork1.png")}
    />
  ),
};

