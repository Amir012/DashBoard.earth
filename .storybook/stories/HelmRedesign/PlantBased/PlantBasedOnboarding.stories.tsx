import React from "react";
import Fork from "../../../../screens/HelmRedesign/Onboarding/Components/Fork";
import { Progress } from "../../../../screens/HelmRedesign/Onboarding/Components/HeaderComponent";
import ForkNext from "../../../../screens/HelmRedesign/Onboarding/Components/NextFork";
export default {
  title: "HelmRedesign/PlantBased",
};

export const FirstOnboarding = {
  name: "Onboarding 1",
  render: () => (
    <Fork
    PlantStyle={true}
    headerImageSource={require('../../../../assets/images/PlantBased1.png')}
    onBackPress={()=>{}}
    titleText={"Let’s get started."}
    bodyText={"Are you vegetarian or vegan? "}
    noButtonText={"Yes"}
    yesButtonText={"No"}
    bodystyle={{letterSpacing:-1}}
    headerProgress={Progress.firstStep}
    PlantBasedOnboarding={true}
    onYesPress={()=>{}}
    onNoButtonPress={()=>{}}
  />
  ),
};
export const YesFlow = {
  name: "Yes Flow",
  render: () => (
    <ForkNext
    onBackPress={()=>{}}
    onNextPress={()=>{}}
    titleText="That’s great!"
    bodyText1={"That’s great! Eating plant-based meals is healthier for the planet and your neighborhood; it prevents pollution and lowers methane emissions in LA.\n\nEarn 2 sprouts every day that you eat all plant-based meals!"}
    headerImageSource={require('../../../../assets/images/PlantBased2.png')}
    ButtonText={"Continue"}
    headerProgress={Progress.fourthStep}
  />
  ),
};
export const NoFlow = {
  name: "Fork Yes Screen 2",
  render: () => (
    <ForkNext
        onBackPress={()=>{}}
        onNextPress={()=>{}}
        bodyText1={"Eating plant-based meals is healthier for the planet and your neighborhood; it prevents pollution and lowers methane emissions in LA."}
        bodyText2="Earn 2 sprouts every day that you eat all plant-based meals!"
        headerImageSource={require('../../../../assets/images/PlantBased2.png')}
        headerProgress={Progress.fifthStep}
        ButtonText={"Continue"}
      />
  ),
};