import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import CompostHomeScreen from "screens/Compost/CompostHomeScreen/CompostHome";
import { View } from "react-native";
import { StoryObj } from "@storybook/react-native";
import CompostActions from "screens/Compost/CompostHomeScreen/Component/CompostActions";

export default {
  title: "Tracking/Screens",
};

export const HomeStory: StoryObj<typeof CompostHomeScreen> = {
  name: "Home (under construction)",
  render: () => (
    <CompostActions
      CompostActionHeading={"This week’s prize is $100 to REI"}
      onPressCompostAction={()=>{}}
      compostComplete={false}
      onPressEWasteAction={()=>{}}
      EWasteComplete={false}
      titleCompostText={"Compost"}
      descriptionCompostText={"+1 sprout"}
      titleEWasteText={"Recycle e-waste"}
      descriptionEWasteText={"Completed!"}
    />
  ),
};
export const HomeStoryComplete: StoryObj<typeof CompostHomeScreen> = {
  name: "Home Completeion (under construction)",
  render: () => (
    <CompostActions
    CompostActionHeading={"This week’s prize is $100 to REI"}
    onPressCompostAction={()=>{}}
    compostComplete={true}
    onPressEWasteAction={()=>{}}
    EWasteComplete={true}
    titleCompostText={"Compost"}
    descriptionCompostText={"+1 sprout"}
    titleEWasteText={"Recycle e-waste"}
    descriptionEWasteText={"Completed!"}
  />
  ),
};