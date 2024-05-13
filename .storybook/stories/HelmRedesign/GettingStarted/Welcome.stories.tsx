import React from "react";
import Welcome1 from "../../../../screens/HelmRedesign/GettingStarted/components/Welcome1";
import Welcome2 from "../../../../screens/HelmRedesign/GettingStarted/components/Welcome2";
import Welcome3 from "../../../../screens/HelmRedesign/GettingStarted/components/Welcome3";

export default {
  title: "HelmRedesign/GettingStarted",
};

export const Welcome1Story = {
  name: "Welcome 1",
  render: () => (
    <Welcome1
      firstDescriptionText={"Take climate action."}
      secondDescriptionText={"See your impact."}
      thridDescriptionText={"Win prizes."}
      continueButtonText={"Continue"}
      onContinue={() => {}}
    />
  ),
};

export const Welcome2Story = {
  name: "Welcome 2",
  render: () => (
    <Welcome2
      badgeValue1={"17"}
      badgeValue2={"5"}
      continueButtonText={"Continue"}
      titleText={"Welcome to Helm!"}
      subTitleText={
        "Let’s get started on your journey to a more sustainable lifestyle."
      }
      onContinue={() => {}}
    />
  ),
};

export const Welcome3Story = {
  name: "Welcome 3",
  render: () => (
    <Welcome3
      badgeValue="17"
      continueButtonText="Continue"
      descriptionText="You’ve earned 2 points for signing up! Each point is a ticket into this week’s prize. Take your first climate action to earn more points and see your impact grow!"
      onContinue={() => {}}
      titleText="Welcome"
    />
  ),
};
