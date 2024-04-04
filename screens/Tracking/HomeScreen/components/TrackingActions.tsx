import React from "react";
import { View, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import TrackButtonsSection, { SectionSeparator } from "./TrackButtonsSection";
import TrackButtonCompleted from "../components/TrackButtonCompleted";
import TrackButtonNonRecurring from "../components/TrackButtonNonRecurring";
import TrackButtonInitial from "../components/TrackButtonInitial";
import TrackButtonOptions from "../components/TrackButtonOptions";

interface Props {
  onPressCompostAction: (item: any) => void;
  onPressEWasteAction: (item: any) => void;
  OnPressOHMAction: (item: any) => void;
  OnPressPlantBased: (item: any) => void;
  handlePlantBaseActionCompleteion: (item: any) => void;
  TrackingTooltipState?: boolean;
  handleTransitCompleteion: (item: any) => void;
  handleCompostCompleteion: (item: any) => void;
  OnpressTransitAction: (item: any) => void;
  CompostNoCompleteion?: any;
  CompostLoading?: boolean;
  DailyAction?: any;
  OneTimeActionText?: any;
  DailyActionData?: any;
  OnetimeData?: any;
  PlantBaseActionCompleteion?: any;
  TranitNoCompleteion?: any;
  TransitLoading: boolean;
  PlantLoading: boolean;
  YesText?: any;
  NoText?: any;
}

const TrackingActions: React.FC<Props> = ({
  OnpressTransitAction,
  onPressCompostAction,
  onPressEWasteAction,
  OnPressOHMAction,
  OnPressPlantBased,
  handlePlantBaseActionCompleteion,
  handleCompostCompleteion,
  handleTransitCompleteion,
  TrackingTooltipState,
  CompostNoCompleteion,
  PlantLoading,
  TransitLoading,
  PlantBaseActionCompleteion,
  CompostLoading,
  DailyAction,
  OneTimeActionText,
  DailyActionData,
  OnetimeData,
  TranitNoCompleteion,
  YesText,
  NoText,
}) => {
  const handleNavigation = (item: any) => {
    item?.dataTags?.map((tag: string) => {
      switch (tag) {
        case "OhmconnectMVP":
          return OnPressOHMAction(item);
        case "E-waste MVP":
          return onPressEWasteAction(item);
        case "compost-mvp":
          return onPressCompostAction(item);
        case "plant-based-meals":
          return OnPressPlantBased(item);
        case "transit-action":
          return OnpressTransitAction(item);
        default:
          return null;
      }
    });
  };
  const renderItem = ({ item }: { item: any }) => {
    const {
      id,
      rewardAmount,
      actionCompleted,
      localeString,
      onBoardingCompleted,
      dataTags,
      completedActionText,
      callToAction,
    } = item;

    const platbasedCompleted = actionCompleted
      ? actionCompleted
      : PlantBaseActionCompleteion
      ? PlantBaseActionCompleteion
      : null;

    const transitCompleted = actionCompleted
      ? actionCompleted
      : TranitNoCompleteion
      ? TranitNoCompleteion
      : null;

    const compostCompleted = actionCompleted
      ? actionCompleted
      : CompostNoCompleteion
      ? CompostNoCompleteion
      : null;

    if (dataTags.includes("plant-based-meals") && onBoardingCompleted) {
      if (platbasedCompleted) {
        return (
          <TrackButtonCompleted
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            subTitleText={completedActionText}
            onPress={() => handleNavigation(item)}
            loading={PlantLoading}
            key={`trackbutton-plant-based-completed-${id}`}
          />
        );
      } else {
        return (
          <TrackButtonOptions
            titleText={callToAction}
            sproutsCount={rewardAmount}
            onYesSelected={() => handleNavigation(item)}
            onNoSelected={() => handlePlantBaseActionCompleteion(item)}
            loading={PlantLoading}
            Yes={YesText}
            No={NoText}
            key={`trackbutton-plant-based-${id}`}
          />
        );
      }
    } else if (dataTags.includes("transit-action") && onBoardingCompleted) {
      if (transitCompleted) {
        return (
          <TrackButtonCompleted
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            subTitleText={completedActionText}
            onPress={() => handleNavigation(item)}
            loading={TransitLoading}
            key={`trackbutton-transit-completed-${id}`}
          />
        );
      } else {
        return (
          <TrackButtonOptions
            titleText={callToAction}
            sproutsCount={rewardAmount}
            onYesSelected={() => handleNavigation(item)}
            onNoSelected={() => handleTransitCompleteion(item)}
            loading={TransitLoading}
            Yes={YesText}
            No={NoText}
            key={`trackbutton-plant-based-completed-${id}`}
          />
        );
      }
    } else if (dataTags.includes("compost-mvp") && onBoardingCompleted) {
      if (compostCompleted) {
        return (
          <TrackButtonCompleted
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            subTitleText={completedActionText}
            onPress={() => handleNavigation(item)}
            loading={PlantLoading}
            key={`trackbutton-compost-mvp-${id}`}
          />
        );
      } else {
        return (
          <TrackButtonOptions
            titleText={callToAction}
            sproutsCount={rewardAmount}
            onYesSelected={() => handleNavigation(item)}
            onNoSelected={() => handleCompostCompleteion(item)}
            loading={PlantLoading}
            Yes={YesText}
            No={NoText}
            key={`trackbutton-compost-mvp-${id}`}
          />
        );
      }
    } else {
      if (actionCompleted ?? false) {
        return (
          <TrackButtonCompleted
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            onPress={() => handleNavigation(item)}
            loading={PlantLoading}
          />
        );
      } else {
        return (
          <TrackButtonInitial
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            onPress={() => handleNavigation(item)}
            loading={false}
            key={`trackbutton-plant-based-${id}`}
          />
        );
      }
    }
  };

  const renderItemOnetime = ({ item }: { item: any }) => {
    const {
      id,
      rewardAmount,
      actionCompleted,
      localeString,
      onBoardingCompleted,
      completedActionText,
      callToAction,
    } = item;

    if (onBoardingCompleted) {
      if (actionCompleted) {
        return (
          <TrackButtonCompleted
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            subTitleText={completedActionText}
            onPress={() => handleNavigation(item)}
            loading={false}
            key={`trackbutton-completed-${id}`}
          />
        );
      } else {
        return (
          <TrackButtonNonRecurring
            titleText={callToAction}
            sproutsCount={rewardAmount}
            onPress={() => handleNavigation(item)}
            loading={false}
            key={`trackbutton-onetime-${id}`}
          />
        );
      }
    } else {
      if (actionCompleted ?? false) {
        return (
          <TrackButtonCompleted
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            subTitleText={completedActionText}
            onPress={() => handleNavigation(item)}
            loading={false}
            key={`trackbutton-completed-${id}`}
          />
        );
      } else {
        return (
          <TrackButtonInitial
            titleText={localeString?.title}
            sproutsCount={rewardAmount}
            onPress={() => handleNavigation(item)}
            loading={false}
            key={`trackbutton-initial-${id}`}
          />
        );
      }
    }
  };

  return (
    <View style={[{ marginTop: 15, backgroundColor: Colors.white }]}>
      <View style={styles.container}>
        <TrackButtonsSection titleText={DailyAction}>
          {DailyActionData?.map((item: any) => {
            return (
              <View key={`daily-action-${item?.id}`}>
                {renderItem({ item })}
                <SectionSeparator />
              </View>
            );
          })}
          <SectionSeparator />
        </TrackButtonsSection>
        <TrackButtonsSection titleText={OneTimeActionText}>
          {OnetimeData?.map((item: any) => {
            return (
              <View key={`onetime-action-${item?.id}`}>
                {renderItemOnetime({ item })}
                <SectionSeparator />
              </View>
            );
          })}
        </TrackButtonsSection>
      </View>
    </View>
  );
};

export default TrackingActions;

const styles = StyleSheet.create({
  action: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },
  container: {
    width: "100%",
  },
  circleImage: { opacity: 0.5, height: 158, width: 158 },
  featuredforsmallDevice: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    color: Colors.primaryGround900,
    textAlign: "center",
    ...Typography.gilroysemi_24_line28,
  },
  featured: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    color: Colors.primaryGround900,
    textAlign: "center",
    ...Typography.gilroy_semibold28,
  },
  dailyActionText: {
    paddingHorizontal: 19,
    ...Typography.giloryRegular_16_line20,
    color: Colors.primaryGround900,
  },
});
