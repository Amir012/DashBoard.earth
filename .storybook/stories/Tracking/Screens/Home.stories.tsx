import React, { useState } from "react";
import TrackingActions from "../../../../screens/Tracking/HomeScreen/components/TrackingActions";
import { RenderTabs } from "../../../../screens/Tracking/HomeScreen/components/ImpactTab";
import WeeklyLoggedText from "../../../../screens/Tracking/HomeScreen/components/SocialProof";
import { ScrollView, View } from "react-native";
import SproutsHeader from "../../../../components/SproutsHeader";
import MenuIconHeader from "../../../../components/MenuIconHeader";
import CompostHeader from "../../../../components/CompostHeader";
import EmptyStateComponent from "../../../../screens/Tracking/HomeScreen/components/EmptyImpactCard";
export default {
  title: "Tracking/Screens",
};

export const HomeStory = {
  name: "Home (under construction)",
  render: () => (
   <ScrollView>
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
   </ScrollView>
  ),
};
export const HomeStoryComplete = {
  name: "Home Completeion (under construction)",
  render: () => {
    const [selectedItemId, setSelectedItemId] = useState(0);

    const handleItemClick = (itemId:any) => {
      setSelectedItemId(itemId)
      // Handle item click logic here
    };

    return (
    <ScrollView>
      <View style={{ flex: 1, paddingHorizontal: 15 }}>
      <CompostHeader
        leftAction={<MenuIconHeader/>}
        rightAction={
          <SproutsHeader
            SingleSproutCount={"Sprouts"}
            MultipleSproutCount={""}
          />
        }
      />
    </View>
        <View style={{flex:1}}>
        <TrackingActions
          CompostActionHeading="Win $100 at REI"
          titleCompostText="Compost"
          descriptionCompostText="+1 sprout"
          onPressCompostAction={() => {}}
          titleEWasteText="E-Waste"
          descriptionEWasteText="+20 sprout"
          onPressEWasteAction={() => {}}
          Electricitytitle={"Lower your energy bill"}
          Electricitydesc={"+20 sprout"}
      />
      <WeeklyLoggedText
        compostCount={26}
        Description={"Angelenos have been logged this week"}
      />
        </View>

    <RenderTabs
          selectedItem={selectedItemId}
          neighborhoodText={"Impact Tab"}
          LAText={"LA Country"}
          ImpactText={"Your Impact"}
          handleItemClick={handleItemClick}
        />
      {selectedItemId===0 &&
      ( <EmptyStateComponent
        headerText={"Log for the first time to see your impact and earn rewards."}
        bodyText={"Earn 1 sprout every time you log your compost. Collect sprouts to increase your odds in our weekly raffle."}
      />)}
    </ScrollView>
  )},
};