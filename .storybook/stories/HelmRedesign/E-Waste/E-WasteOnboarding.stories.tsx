import React from "react";
import Fork from "../../../../screens/HelmRedesign/Onboarding/Components/Fork";
import { Progress } from "../../../../screens/HelmRedesign/Onboarding/Components/HeaderComponent";
import ForkNext from "../../../../screens/HelmRedesign/Onboarding/Components/NextFork";
import EWasteSteps from "../../../../screens/HelmRedesign/Onboarding/E-Waste/components/EWasteSteps";
import EWasteMap from '../../../../screens/HelmRedesign/Onboarding/E-Waste/components/EWasteMap';
import ImageUpload from '../../../../screens/HelmRedesign/Onboarding/E-Waste/components/ImageUpload'
export default {
  title: "HelmRedesign/E-Waste",
};

export const EWaste1 = {
  name: "Onboarding 1",
  render: () => (
    <Fork
    PlantStyle={true}
    headerImageSource={require('../../../../assets/images/EWaste-fork.png')}
    onBackPress={()=>{}}
    titleText={"Let’s get started."}
    bodyText={"Do you have a box of old electronics (laptops, phones, batteries, cords) that you haven't figured out how to easily dispose of?"}
    noButtonText={"Yes"}
    yesButtonText={"No"}
    headerProgress={Progress.firstStep}
    PlantBasedOnboarding={true}
    onYesPress={()=>{}}
    onNoButtonPress={()=>{}}
  />
  ),
};
export const EWasteMapScreen = {
  name: "EWasteMap",
  render: () => (
    <EWasteMap />
  ),
};


export const EWasteNo = {
  name: "Fork No",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      ButtonText={"Continue"}
      headerProgress={Progress.fifthStep}
      bodyText1="Keeping electronics out of the landfill prevents toxic materials from leaching into the environment."
      bodyText2="Next time you have any piled up, we'll help you find the right place to drop off your e-waste and earn rewards."
      headerImageSource={require("../../../../assets/images/EWaste-fork1.png")}
    />
  ),
};
export const EWasteYes = {
  name: "Fork Yes",
  render: () => (
    <ForkNext
      onBackPress={() => {}}
      onNextPress={() => {}}
      ButtonText={"Continue"}
      headerProgress={Progress.fourthStep}
      bodyText1="Great! You’re helping LA County when you keep electronics out of the landfill and prevent toxic materials from leaching into the environment"
      bodyText2="Let’s find a good place to drop off your e-waste and earn sprouts!"
      headerImageSource={require("../../../../assets/images/EWaste-fork1.png")}
    />
  ),
};
export const EWasteActionScreen = {
  name: "E-Waste Action Screen",
  render: () => (
    <EWasteSteps
      onBackPress={() => {}}
      headerText={"Recycle your e-waste"}
      step1Title={"Step 1"}
      step1HeaderTitle={"Find your nearest drop-off location"}
      step1Body={"Sites accept most electronics, including laptops, cell phones, cables, TVs, monitors, and batteries. Clear any data from your device(s) before dropping them off!"}
      urlheading={"Learn more here"}
      mapHeading={"Get Directions"}
      step2Title={"Step 2"}
      step2HeaderTitle={"Take a Selfie at the drop-off location"}
      step3Title={"Step 3"}
      step3HeaderTitle={"Upload your photo to earn rewards"}
      buttonText={"Upload Photo"}
      ButtonOnpress={()=>{}}
    />
  ),
};
export const ImageUploadStory = {
  name: "ImageUpload",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      headerstyle={{    width: "100%",
      paddingHorizontal: 20,
      paddingBottom: "3%",
      flexDirection: "row",
      backgroundColor: "transparent",}}
      OHMstyle={false}
      buttonText="Verify and Complete"
      titleText="Upload your selfie at a collection site"
      descriptionText="We're going to use your photo to verify that you've dropped off e-waste. Your photo won't be shared."
      OnCameraCTA={() => {}}
      OnCTAPress={() => {}}
    />
  ),
};
export const AfterImageUpload = {
  name: "AfterImageUpload",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      headerstyle={{    width: "100%",
      paddingHorizontal: 20,
      paddingBottom: "3%",
      flexDirection: "row",
      backgroundColor: "transparent",}}
      OHMstyle={false}
      buttonText="Verify and Complete"
      titleText="Upload your selfie at a collection site"
      descriptionText="We're going to use your photo to verify that you've dropped off e-waste. Your photo won't be shared."
      imageSource={require("../../../../assets/images/testUpload.png")}
      OnCameraCTA={() => {}}
      OnCTAPress={() => {}}
    />
  ),
};