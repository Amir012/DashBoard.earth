import React from "react";
import Fork from "../../../../screens/HelmRedesign/Onboarding/Components/Fork";
import { Progress } from "../../../../screens/HelmRedesign/Onboarding/Components/HeaderComponent";
import ForkNext from "../../../../screens/HelmRedesign/Onboarding/Components/NextFork";
export default {
  title: "HelmRedesign/Onboarding",
};

export const Compost1Story = {
  name: "Fork",
  render: () => (
    <Fork
      onBackPress={() => {}}
      titleText="Let’s get started."
      bodyText="Do you already separate your food scraps from the rest of your trash and put them in the green bin or a compost pile?"
      noButtonText="Yes"
      yesButtonText="No"
      notSureButtonText="Sometimes"
      onYesPress={() => {}}
      onNoButtonPress={() => {}}
      onNoSurePress={() => {}}
      headerProgress={Progress.firstStep}
      headerImageSource={require("../../../../assets/images/Fork_Image.png")}
    />
  ),
};
export const CompostYes1Story = {
  name: "Fork Yes Screen 1",
  render: () => (
    <ForkNext
        onBackPress={()=>{}}
        onNextPress={()=>{}}
        titleText="That’s great!"
        bodyText1="You're already taking one of the most impactful climate actions in Los Angeles. We'll help you track the impact of your compost — and earn rewards for what you're already doing."
        headerImageSource={require("../../../../assets/images/Fork_Image5.png")}
        ButtonText={"Continue"}
        headerProgress={Progress.fourthStep}
      />
  ),
};
export const CompostYes2Story = {
  name: "Fork Yes Screen 2",
  render: () => (
    <ForkNext
        onBackPress={()=>{}}
        onNextPress={()=>{}}
        bodyText1="LA County is trying to divert 95% of trash away from landfills by 2028. 
        Food waste is a huge contributor to the landfill, and your composting can help!"
        headerImageSource={require("../../../../assets/images/Fork_Image3.png")}
        ButtonText={"Continue"}
        headerProgress={Progress.fifthStep}
      />
  ),
};