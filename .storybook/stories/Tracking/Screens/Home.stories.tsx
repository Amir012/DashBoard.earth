import React from "react";
import TrackingActions from "../../../../screens/Compost/CompostHomeScreen/Component/TrackingActions";

export default {
  title: "Tracking/Screens",
};

export const HomeStory = {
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
export const HomeStoryComplete = {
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