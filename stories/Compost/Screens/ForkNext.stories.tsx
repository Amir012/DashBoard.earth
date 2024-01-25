import { StoryObj } from "@storybook/react-native";
import { Progress } from "screens/Compost/Component/HeaderComponent";
import ForkNext from "screens/Compost/Component/ForkNext";
import ForkLast from "screens/Compost/Component/ForkLast";

export default {
  title: "Compost/Screens",
};

export const ForkYes1Story: StoryObj<typeof ForkNext> = {
  name: "Fork Yes 1",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="You’re already taking one of the most impactful climate actions in Los Angeles. We’ll help you track the impact of your compost and earn rewards for what you’re already doing."
      headerImageSource={require("../../../assets/images/Fork_Image5.png")}
      headerProgress={Progress.secondStep}
    />
  ),
};

export const ForkYes2Story: StoryObj<typeof ForkNext> = {
  name: "Fork Yes 2",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="Great! You’re helping LA County when you keep electronics out of the landfill and prevent toxic materials from leaching into the environment."
      bodyText2="Let’s find a good place to drop off your e-waste and earn sprouts!"
      headerImageSource={require("../../../assets/images/Fork_Image3.png")}
      headerProgress={Progress.thirdStep}
    />
  ),
};

export const ForkNo1Story: StoryObj<typeof ForkNext> = {
  name: "Fork No 1",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="Keeping electronics out of the landfill prevents toxic materials from leaching into the environment."
      bodyText2="Next time you have any piled up, we'll help you find the right place to drop off your e-waste and earn rewards."
      headerImageSource={require("../../../assets/images/Fork_Image5.png")}
      headerProgress={Progress.secondStep}
    />
  ),
};

export const ForkNo2Story: StoryObj<typeof ForkNext> = {
  name: "Fork No 2",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      bodyText1="Keeping electronics out of the landfill prevents toxic materials from leaching into the environment."
      bodyText2="Next time you have any piled up, we'll help you find the right place to drop off your e-waste and earn rewards."
      headerImageSource={require("../../../assets/images/Fork_Image3.png")}
      headerProgress={Progress.thirdStep}
    />
  ),
};

export const ForkNo3Story: StoryObj<typeof ForkNext> = {
  name: "Fork No 3",
  render: () => (
    <ForkLast
      headerImageSource={require("../../../assets/images/Fork_Image4.png")}
      onBackPress={() => {}}
      onNextPress={() => {}}
      headerText1="Here’s how you can get get started."
      list1Text="Choose a place to put your food scraps"
      list2Text="Make it unstinky"
      list3Text="Decide where to dump or drop it off"
      headerProgress={Progress.fourthStep}
    />
  ),
};
