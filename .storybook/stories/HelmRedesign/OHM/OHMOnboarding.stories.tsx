import React from "react";
import { Progress } from "../../../../screens/HelmRedesign/Onboarding/Components/HeaderComponent";
import ForkNext from "../../../../screens/HelmRedesign/Onboarding/Components/NextFork";
import OhmConnectSteps from "../../../../screens/HelmRedesign/Onboarding/OHM/Component/OhmConnectSteps";
import { ImageUpload } from "../../../../screens/HelmRedesign/components/ImageUpload";
import { OhmConnectWebviewScreen } from "../../../../screens/HelmRedesign/Onboarding/OHM/OhmConnectWebviewScreen";
export default {
  title: "HelmRedesign/OHM",
};

export const OHM_Onbaoarding_1 = {
  name: "OHM ONBOARDING 1",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      buttonText={"Continue"}
      headerProgress={Progress.firstStep}
      bodyText1="OhmConnect is a free service that rewards you for saving energy when it matters most to the grid and the environment."
      titleText="Let’s get started."
      headerImageSource={require("../../../../assets/images/Ohm3.png")}
    />
  ),
};
export const OHM_Onbaoarding_2 = {
  name: "OHM ONBOARDING 2",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      buttonText={"Continue"}
      headerProgress={Progress.fourthStep}
      bodyText1="Link your SCE or SDG&E account so that OhmConnect can help you reduce your energy usage through alerts and smart home integrations during peak hours."
      titleText="How it works"
      headerImageSource={require("../../../../assets/images/Ohm2.png")}
    />
  ),
};
export const OHM_Onbaoarding_3 = {
  name: "OHM ONBOARDING 3",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      buttonText={"Continue"}
      headerProgress={Progress.fifthStep}
      bodyText1="Utility providers pay OhmConnect for those savings, and then OhmConnect passes along those payments to participants like you!"
      titleText="How it works"
      headerImageSource={require("../../../../assets/images/Ohm1.png")}
    />
  ),
};
export const OHMActionScreen = {
  name: "OHM Action Screen",
  render: () => (
    <OhmConnectSteps
      headerstyle={false}
      headerText="Lower your energy bill"
      title={"Step 1"}
      step1NameText={"Sign up for OhmConnect"}
      step1BodyText={
        "You’ll enter your zip code, link your SCE or SDG&E account to OhmConnect, and answer a few questions about your energy usage."
      }
      onStep1ActionPress={() => {}}
      urlheading={"Sign up for Ohm Connect"}
      step2NameText={"Step 2"}
      step2TitleText={"Take a screenshot"}
      step2BodyText={
        "Once you’ve made your account, grab a screenshot of your OhmConnect home page to show us you’ve signed up."
      }
      step3TitleText={"Step 3"}
      step3ActionText="Upload screenshot"
      step3BodyText={
        "Return to this page, upload your screenshot, and earn 20 points!"
      }
      onButtonPress={() => {}}
      buttonText={"Upload Screenshot"}
      onBackPress={() => {}}
    />
  ),
};
export const OHMImageUpload = {
  name: "ImageUpload",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      headerStyle={{
        width: "100%",
        paddingHorizontal: 20,
        paddingBottom: "3%",
        flexDirection: "row",
        backgroundColor: "transparent",
      }}
      oHMstyle={true}
      titleText="Upload your OhmConnect screenshot"
      descriptionText="We'll use to use your photo to verify that you've completed setting up your OhmConnect profile."
      onCameraCTA={() => {}}
    />
  ),
};
export const AfterImageUpload = {
  name: "ImageUpload",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      headerStyle={{
        width: "100%",
        paddingHorizontal: 20,
        paddingBottom: "3%",
        flexDirection: "row",
        backgroundColor: "transparent",
      }}
      oHMstyle={true}
      titleText="Upload your OhmConnect screenshot"
      imageSource={require("../../../../assets/images/Fork_Image2.png")}
      descriptionText="We'll use to use your photo to verify that you've completed setting up your OhmConnect profile."
      onCameraCTA={() => {}}
    />
  ),
};
export const WebView = {
  name: "WebView",
  render: () => (
    <OhmConnectWebviewScreen
      Heading={"Back to Dashboard.Earth"}
      // @ts-expect-error Type 'undefined' is not assignable
      navigation={undefined}
      // @ts-expect-error Type 'undefined' is not assignable
      route={undefined}
    />
  ),
};
