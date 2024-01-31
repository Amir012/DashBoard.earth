import React from "react";
import { PrimaryButton } from "../../screens/OnboardingScreens/components/PrimaryButton";
import { ComponentMeta, Story, StoryObj } from "@storybook/react-native";
import Colors from "constants/Colors";
import TrackingAction from "screens/Compost/CompostHomeScreen/Component/TrackingAction";
import { View } from "react-native";
import TrackingActions from "screens/Compost/CompostHomeScreen/Component/TrackingActions";
import TrackTooltip, { TooltipArrowPosition } from "components/TrackTooltip";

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

  export const TrackTooltipLeftStory: StoryObj<typeof PrimaryButton> = {
    name: "Track tooltip left",
    render: () => (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <TrackTooltip
            title="Earn sprouts, get rewarded"
            body="For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"
            buttonText="Start earning"
            onClose={() => {}}
            arrowPosition={TooltipArrowPosition.LEFT}
        />
      </View>
    ),
  };
  
  export const TrackTooltipRightStory: StoryObj<typeof PrimaryButton> = {
    name: "Track tooltip right",
    render: () => (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <TrackTooltip
            title="Earn sprouts, get rewarded"
            body="For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"
            buttonText="Start earning"
            onClose={() => {}}
            arrowPosition={TooltipArrowPosition.RIGHT}
        />
      </View>
    ),
  };
  

  
