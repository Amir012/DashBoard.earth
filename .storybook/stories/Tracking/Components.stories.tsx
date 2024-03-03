import React from "react";
import { View } from "react-native";
import TrackingAction from "../../../screens/Tracking/HomeScreen/components/TrackingAction";
import TrackingActions from "../../../screens/Tracking/HomeScreen/components/TrackingActions";
import TrackTooltip, { TooltipArrowPosition } from "../../../components/TrackTooltip";

export default {
  title: "Tracking/Components",
};

export const TrackButtonStory = {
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

export const TrackButtonsStory = {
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

  export const TrackTooltipLeftStory = {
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
  
  export const TrackTooltipRightStory = {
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

  export const TrackStackButtontActiveStory = {
    name: "Track stack button active",
    render: () => (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        
      </View>
    ),
  };
  
  export const TrackStackButtontCompletedStory = {
    name: "Track stack button completed",
    render: () => (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        
      </View>
    ),
  };
  

  
