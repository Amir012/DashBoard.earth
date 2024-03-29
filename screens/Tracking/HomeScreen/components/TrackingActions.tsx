import React from "react";
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Pressable,
} from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import TrackButtonsSection, { SectionSeparator } from "./TrackButtonsSection";
import TrackStackButton from "./TrackStackButton";
import OptionStackButton from "../components/OptionStackButton";
import OneTimeActionButton from "../components/OneTimeActionButton";
import TrackTooltip, { TooltipArrowPosition } from "components/TrackTooltip";

interface Props {
  Action_Tapped_Analytics: () => void;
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
  Action_Tapped_Analytics,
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
    Action_Tapped_Analytics();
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
  const renderItem = ({ item}: { item: any }) => {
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
    return (
      <View key={id}>
        {dataTags.includes("plant-based-meals") && onBoardingCompleted ? (
          <OptionStackButton
            TrackingTooltipState={TrackingTooltipState}
            loading={PlantLoading}
            CompostActionIcon={onBoardingCompleted}
            titleText={localeString?.title}
            subTitleText={
              "+" + rewardAmount + " " + localeString?.rewardAmountText
            }
            CompletedStateText={completedActionText}
            completed={
              actionCompleted
                ? actionCompleted
                : PlantBaseActionCompleteion
                ? PlantBaseActionCompleteion
                : null
            }
            onPress={() => handleNavigation(item)}
            callToAction={callToAction}
            OnPressNo={() => handlePlantBaseActionCompleteion(item)}
            YesText={YesText}
            NoText={NoText}
            key={`optionstack-plant-based-${id}`}
          />
        ) : dataTags.includes("transit-action") && onBoardingCompleted ? (
          <OptionStackButton
            TrackingTooltipState={TrackingTooltipState}
            loading={TransitLoading}
            CompostActionIcon={onBoardingCompleted}
            titleText={localeString?.title}
            subTitleText={
              "+" + rewardAmount + " " + localeString?.rewardAmountText
            }
            callToAction={callToAction}
            CompletedStateText={completedActionText}
            completed={
              actionCompleted
                ? actionCompleted
                : TranitNoCompleteion
                ? TranitNoCompleteion
                : null
            }
            onPress={() => handleNavigation(item)}
            OnPressNo={() => handleTransitCompleteion(item)}
            key={`optionstack-transit-${id}`}
            YesText={YesText}
            NoText={NoText}
          />
        ) : dataTags.includes("compost-mvp") && onBoardingCompleted ? (
          <OptionStackButton
            TrackingTooltipState={TrackingTooltipState}
            loading={CompostLoading}
            CompostActionIcon={onBoardingCompleted}
            titleText={localeString?.title}
            subTitleText={
              "+" + rewardAmount + " " + localeString?.rewardAmountText
            }
            callToAction={callToAction}
            CompletedStateText={completedActionText}
            completed={
              actionCompleted
                ? actionCompleted
                : CompostNoCompleteion
                ? CompostNoCompleteion
                : null
            }
            onPress={() => handleNavigation(item)}
            OnPressNo={() => handleCompostCompleteion(item)}
            key={`optionstack-mvp-${id}`}
            YesText={YesText}
            NoText={NoText}
          />
        ) : (
          <TrackStackButton
            TrackingTooltipState={TrackingTooltipState}
            loading={false}
            CompostActionIcon={onBoardingCompleted}
            titleText={localeString?.title}
            CompletedStateText={completedActionText}
            subTitleText={
              "+" + rewardAmount + " " + localeString?.rewardAmountText
            }
            completed={actionCompleted ?? false}
            onPress={() => handleNavigation(item)}
            key={`trackstack-${id}`}
          />
        )}
        <SectionSeparator />
      </View>
    );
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

    return (
      <View key={id}>
        {onBoardingCompleted ? (
          <OneTimeActionButton
            TrackingTooltipState={TrackingTooltipState}
            CompostActionIcon={onBoardingCompleted}
            titleText={localeString?.title}
            subTitleText={
              "+" + rewardAmount + " " + localeString?.rewardAmountText
            }
            CompletedStateText={completedActionText}
            completed={actionCompleted}
            onPress={() => handleNavigation(item)}
            callToAction={callToAction}
            key={`onetime-action-${id}`}
          />
        ) : (
          <TrackStackButton
            TrackingTooltipState={TrackingTooltipState}
            loading={false}
            CompostActionIcon={onBoardingCompleted}
            titleText={localeString?.title}
            CompletedStateText={completedActionText}
            subTitleText={
              "+" + rewardAmount + " " + localeString?.rewardAmountText
            }
            completed={actionCompleted ?? false}
            onPress={() => handleNavigation(item)}
            key={`track-stack-${id}`}
          />
        )}
        <SectionSeparator />
      </View>
    );
  };

  return (
    <View style={[{ marginTop: 15, backgroundColor: Colors.white }]}>
      <View style={styles.container}>
        <TrackButtonsSection titleText={DailyAction}>
          {DailyActionData.map((item: any) => {
            return renderItem({ item });
          })}
          <SectionSeparator />
        </TrackButtonsSection>
        <TrackButtonsSection titleText={OneTimeActionText}>
          {DailyActionData.map((item: any) => {
            return renderItemOnetime({ item });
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
