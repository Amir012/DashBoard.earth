import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import TrackingAction from "../../../screens/Tracking/HomeScreen/components/TrackingAction";
import TrackingActions from "../../../screens/Tracking/HomeScreen/components/TrackingActions";
import TrackTooltip, {
  TooltipArrowPosition,
} from "../../../components/TrackTooltip";
import TrackStackButton from "../../../screens/Tracking/HomeScreen/components/TrackStackButton";
import TrackButtonsSection, {
  SectionSeparator,
} from "../../../screens/Tracking/HomeScreen/components/TrackButtonsSection";
import TrackButtonCompleted from "../../../screens/Tracking/HomeScreen/components/TrackButtonCompleted";
import TrackButtonInitial from "../../../screens/Tracking/HomeScreen/components/TrackButtonInitial";
import TrackButtonNonRecurring from "../../../screens/Tracking/HomeScreen/components/TrackButtonNonRecurring";
import TrackButtonOptions from "../../../screens/Tracking/HomeScreen/components/TrackButtonOptions";
import CompostHeader from "../../../components/CompostHeader";
import MenuIconHeader from "../../../components/MenuIconHeader";
import SproutsHeader from "../../../components/SproutsHeader";
import WeeklyLoggedText from "../../../screens/Tracking/HomeScreen/components/SocialProof";
import { RenderTabs } from "../../../screens/Tracking/HomeScreen/components/ImpactTab";
import TrackActionButton from "../../../screens/Tracking/components/TrackActionButton";
import PrizeBadge from "../../../screens/Tracking/HomeScreen/components/PrizeBadge";
import SocialActionsBadge from "../../../screens/Tracking/HomeScreen/components/SocialActionsBadge";

import TrackImageComponent from "../../../screens/Tracking/HomeScreen/components/TrackImageComponent";
export default {
  title: "Tracking/Components",
};

export const TrackButtonsStory = {
  name: "Track buttons",
  render: () => (
    <ScrollView style={{ flexGrow: 1 }}>
      <TrackingActions
        onPressCompostAction={() => {}}
        onPressEWasteAction={() => {}}
        CompostLoading={false}
        OnPressOHMAction={() => {}}
        DailyAction={"Daily actions"}
        OneTimeActionText={"One time actions"}
        OnPressPlantBased={() => {}}
        handlePlantBaseActionCompleteion={() => {}}
        handleTransitCompleteion={() => {}}
        handleCompostCompleteion={() => {}}
        OnpressTransitAction={() => {}}
        TransitLoading={false}
        PlantLoading={false}
      />
    </ScrollView>
  ),
};

export const SocialProofStory = {
  name: "Social Proof",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <View style={{backgroundColor:"#E1EFED",paddingHorizontal:10,borderRadius:20}}>
      <WeeklyLoggedText
        compostCount={26}
        Description={"Angelenos have been logged this week"}
      />
      </View>
    </View>
  ),
};
export const NewTrackPrize = {
  name: "Track Prize",
  render: () => (
    <View style={{ flex: 1 }}>
      <TrackImageComponent
        ImageTitle={"This week’s prize:"}
        onInfoPress={() => {}}
        ImageBody={"Heal the Bay aquarium Membership & Lorem ipsum"}
        imageURL={require("../../../assets/images/TrackImage.png")}
      />
    </View>
  ),
};

export const SocialActionsBadgeStory = {
  name: "Social Actions Badge",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <SocialActionsBadge
        members={[]}
        totalMembers={12}
        description={"Angelenos have logged this week"}
      />
    </View>
  ),
};

export const ImpactTab = {
  name: "Impact Tab",
  render: () => {
    const [selectedItemId, setSelectedItemId] = useState(0);

    const handleItemClick = (itemId: any) => {
      setSelectedItemId(itemId);
      // Handle item click logic here
    };

    return (
      <View style={{}}>
        <RenderTabs
          selectedItem={selectedItemId}
          neighborhoodText={"Impact Tab"}
          LAText={"LA Country"}
          ImpactText={"Your Impact"}
          handleItemClick={handleItemClick}
          userNeighborhood="Your Neighborhood"
        />
      </View>
    );
  },
};

export const Header = {
  name: "Compost Header",
  render: () => (
    <View style={{ flex: 1, paddingHorizontal: 15 }}>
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
  ),
};

export const TrackTooltipLeftTopStory = {
  name: "Track tooltip left top",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <TrackTooltip
        title="Earn sprouts, get rewarded"
        body="For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"
        buttonText="Start earning"
        onClose={() => {}}
        arrowPosition={TooltipArrowPosition.LEFT_TOP}
      />
    </View>
  ),
};

export const TrackTooltipRightTopStory = {
  name: "Track tooltip right top",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <TrackTooltip
        title="Earn sprouts, get rewarded"
        body="For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"
        buttonText="Start earning"
        onClose={() => {}}
        arrowPosition={TooltipArrowPosition.RIGHT_TOP}
      />
    </View>
  ),
};

export const TrackTooltipLeftBottomStory = {
  name: "Track tooltip left bottom",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <TrackTooltip
        title="Earn sprouts, get rewarded"
        body="For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"
        buttonText="Start earning"
        onClose={() => {}}
        arrowPosition={TooltipArrowPosition.LEFT_BOTTOM}
      />
    </View>
  ),
};

export const TrackTooltipRightBottomStory = {
  name: "Track tooltip right bottom",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <TrackTooltip
        title="Earn sprouts, get rewarded"
        body="For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"
        buttonText="Start earning"
        onClose={() => {}}
        arrowPosition={TooltipArrowPosition.RIGHT_BOTTOM}
      />
    </View>
  ),
};

export const TrackButtonInitialStory = {
  name: "Track button initial",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <TrackButtonInitial
        titleText="Separate Food Scraps"
        sproutsCount={1}
        onPress={() => {}}
        loading={false}
      />
    </View>
  ),
};

export const TrackButtonCompletedStory = {
  name: "Track button completed",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <TrackButtonCompleted
        titleText="Did you separate your food scraps today?"
        subTitleText="Come back tomorrow to log again!"
        sproutsCount={1}
        onPress={() => {}}
        loading={false}
      />
    </View>
  ),
};

export const TrackButtonOptionsStory = {
  name: "Track button options",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <TrackButtonOptions
        titleText="Did you separate your food scraps today?"
        sproutsCount={1}
        onYesSelected={() => {}}
        onNoSelected={() => {}}
        loading={false}
      />
    </View>
  ),
};

export const TrackButtonNonRecurringStory = {
  name: "Track button non recurring",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <TrackButtonNonRecurring
        titleText="Recycle old electroincs"
        sproutsCount={1}
        onPress={() => {}}
        loading={false}
      />
    </View>
  ),
};

export const TrackStackButtontsSectionStory = {
  name: "Track stack buttons section",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <TrackButtonsSection titleText={"Daily actions"}>
        <TrackStackButton
          titleText="Compost"
          subTitleText="+1 sprout daily"
          completed={true}
          onPress={() => {}}
        />
        <SectionSeparator />
        <TrackStackButton
          completed={false}
          titleText="Compost"
          subTitleText="+1 sprout daily"
          onPress={() => {}}
        />
      </TrackButtonsSection>
    </View>
  ),
};

export const TrackActionButtonStory = {
  name: "Track action button",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <TrackActionButton
        titleText="Separate Food Scraps"
        sproutsCount={1}
        onPress={() => {}}
      />
    </View>
  ),
};

export const PrizeBadgeStory = {
  name: "Prize badge",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
      }}
    >
      <PrizeBadge
        headerText={"This week’s prize:"}
        prizeDescriptionText={"Heal the Bay aquarium Membership & Lorem ipsum "}
      />
    </View>
  ),
};
