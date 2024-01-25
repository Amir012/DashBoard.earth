import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import CompostHomeScreen from "screens/Compost/CompostHomeScreen/CompostHome";
import { View } from "react-native";
import { StoryObj } from "@storybook/react-native";
import TrackingActions from "screens/Compost/CompostHomeScreen/Component/TrackingActions";

export default {
  title: "Tracking/Screens",
};

export const HomeStory: StoryObj<typeof CompostHomeScreen> = {
  name: "Home (under construction)",
  render: () => (
    <TrackingActions
      CompostActionHeading={"This week’s prize is $100 to REI"}
      onPressCompostAction={()=>{}}
      trackingComplete={false}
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
    <TrackingActions
    CompostActionHeading={"This week’s prize is $100 to REI"}
    onPressCompostAction={()=>{}}
    trackingComplete={true}
    onPressEWasteAction={()=>{}}
    EWasteComplete={true}
    titleCompostText={"Compost"}
    descriptionCompostText={"+1 sprout"}
    titleEWasteText={"Recycle e-waste"}
    descriptionEWasteText={"Completed!"}
  />
  ),
};