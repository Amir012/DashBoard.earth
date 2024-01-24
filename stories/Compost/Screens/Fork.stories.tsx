import { StoryObj } from "@storybook/react-native";
import { Progress } from "screens/Compost/Component/HeaderComponent";
import Fork from "screens/Compost/Component/Fork";

export default {
  title: "Compost/Screens",
};

export const ForkStory: StoryObj<typeof Fork> = {
  name: "Fork",
  render: () => (
    <Fork
      onBackPress={() => {}}
      titleText="Let’s get started."
      bodyText="Do you already separate your food scraps from the rest of your trash and put them in the green bin or a compost pile?"
      noButtonText="No"
      yesButtonText="Yes"
      notSureButtonText="Sometimes"
      onYesPress={() => {}}
      onNoButtonPress={() => {}}
      onNoSurePress={() => {}}
      headerProgress={Progress.firstStep}
      headerImageSource={require("../../../assets/images/Fork_Image.png")}
    />
  ),
};
