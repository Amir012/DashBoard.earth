import React from "react";
import { PrimaryButton } from "../../screens/OnboardingScreens/components/PrimaryButton";
import { ComponentMeta, Story, StoryObj } from "@storybook/react-native";
import Colors from "constants/Colors";
import CompostAction from "screens/Compost/CompostHomeScreen/Component/CompostAction";
import { View } from "react-native";
import CompostActions from "screens/Compost/CompostHomeScreen/Component/CompostActions";

export default {
  title: "Tracking/Components",
} as ComponentMeta<any>;

export const TrackButtonStory: StoryObj<typeof PrimaryButton> = {
  name: "Track button",
  render: () => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <CompostAction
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
        <CompostActions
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
  
