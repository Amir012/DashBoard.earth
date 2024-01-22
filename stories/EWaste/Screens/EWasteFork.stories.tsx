import { Meta, StoryObj } from "@storybook/react-native";
import Fork from "screens/EWaste/components/Fork";

export default {
  title: "EWaste/Screensћ",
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
    />
  ),
};
