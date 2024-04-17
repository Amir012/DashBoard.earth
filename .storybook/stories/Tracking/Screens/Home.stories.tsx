import React, { useState } from "react";
import TrackingActions from "../../../../screens/Tracking/HomeScreen/components/TrackingActions";
import { RenderTabs } from "../../../../screens/Tracking/HomeScreen/components/RenderTabs";
import { ScrollView, View } from "react-native";
import SproutsHeader from "../../../../components/SproutsHeader";
import MenuIconHeader from "../../../../components/MenuIconHeader";
import CompostHeader from "../../../../components/CompostHeader";
import EmptyStateComponent from "../../../../screens/Tracking/HomeScreen/components/EmptyImpactCard";
import TrackImageComponent from "../../../../screens/Tracking/HomeScreen/components/TrackImageComponent";
export default {
  title: "Tracking/Screens",
};

export const HomeStory = {
  name: "Home (under construction)",
  render: () => (
    <ScrollView>
      <TrackingActions
        onPressCompostAction={() => {}}
        onPressEWasteAction={() => {}}
        OnPressOHMAction={function (item: any): void {
          throw new Error("Function not implemented.");
        }}
        OnPressPlantBased={function (item: any): void {
          throw new Error("Function not implemented.");
        }}
        handlePlantBaseActionCompleteion={function (item: any): void {
          throw new Error("Function not implemented.");
        }}
        handleTransitCompleteion={function (item: any): void {
          throw new Error("Function not implemented.");
        }}
        handleCompostCompleteion={function (item: any): void {
          throw new Error("Function not implemented.");
        }}
        OnpressTransitAction={function (item: any): void {
          throw new Error("Function not implemented.");
        }}
        CompostLoading={false}
        TransitLoading={false}
        PlantLoading={false}
      />
    </ScrollView>
  ),
};
export const HomeStoryComplete = {
  name: "Home Completeion (under construction)",
  render: () => {
    const [selectedItemId, setSelectedItemId] = useState(0);

    const handleItemClick = (itemId: any) => {
      setSelectedItemId(itemId);
      // Handle item click logic here
    };

    return (
      <ScrollView>
        <View
          style={{ flex: 1, paddingHorizontal: 15, backgroundColor: "#E1EFED" }}
        >
          <CompostHeader
            leftAction={<MenuIconHeader />}
            rightAction={
              <SproutsHeader
                SingleSproutCount={"Sprouts"}
                MultipleSproutCount={""}
              />
            }
          />
        </View>
        <View style={{ flex: 1 }}>
          <TrackImageComponent
            ImageTitle={"This week’s prize:"}
            onInfoPress={() => {}}
            ImageBody={"Heal the Bay aquarium Membership & Lorem ipsum"}
            imageURL={require("../../../../assets/images/TrackImage.png")}
            description={"120 Angelenos have logged this week"}
            filterdata={""}
            compostCount={""}
          />
        </View>

        <RenderTabs
          selectedItem={selectedItemId}
          neighborhoodText={"Impact Tab"}
          LAText={"LA Country"}
          ImpactText={"Your Impact"}
          handleItemClick={handleItemClick}
          userNeighborhood={"Neighborhood"}
        />
        {selectedItemId === 0 && (
          <EmptyStateComponent
            headerText={
              "Log for the first time to see your impact and earn rewards."
            }
            bodyText={
              "Earn 1 sprout every time you log your compost. Collect sprouts to increase your odds in our weekly raffle."
            }
          />
        )}
      </ScrollView>
    );
  },
};
