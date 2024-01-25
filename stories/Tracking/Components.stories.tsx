import React from "react";
import { PrimaryButton } from "../../screens/OnboardingScreens/components/PrimaryButton";
import { ComponentMeta, Story, StoryObj } from "@storybook/react-native";
import Colors from "constants/Colors";
import TrackingAction from "screens/Compost/CompostHomeScreen/Component/TrackingAction";
import { View } from "react-native";
import TrackingActions from "screens/Compost/CompostHomeScreen/Component/TrackingActions";

export default {
  title: "Tracking/Components",
} as ComponentMeta<any>;

export const TrackButtonStory: StoryObj<typeof PrimaryButton> = {
  name: "Track button",
  render: () => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <TrackingAction
        titleText="Compost"
        descriptionText="+1 sprout"
        onPressAction={() => {}}
      />
    </View>
  ),
};

export const TrackButtonsStory: StoryObj<typeof PrimaryButton> = {
    name: "Track buttons",
    render: () => (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <TrackingActions
            titleCompostText="Compost"
            descriptionCompostText="+1 sprout"
            onPressCompostAction={() => {}}
            titleEWasteText="E-Waste"
            descriptionEWasteText="+1 sprout"
            onPressEWasteAction={() => {}}
        />
      </View>
    ),
  };
  
