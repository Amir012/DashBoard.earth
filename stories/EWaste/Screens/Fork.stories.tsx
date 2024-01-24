import { StoryObj } from "@storybook/react-native";
import Fork from "screens/Compost/Component/Fork";

export default {
  title: "EWaste/Screens",
};

export const ForkStory: StoryObj<typeof Fork> = {
  name: "Fork",
  render: () => (
    <Fork
      onBackPress={() => {}}
      titleText="Let’s get started."
      bodyText="Do you have a box of old electronics (laptops, phones, batteries, cords) that you haven't figured out how to easily dispose of?"
      noButtonText="No"
      yesButtonText="Yes"
      notSureButtonText="Not Sure"
      onYesPress={() => {}}
      onNoButtonPress={() => {}}
      onNoSurePress={() => {}}
      headerImageSource={require("../../../assets/images/EWaste-fork.png")}
    />
  ),
};
