import React from "react";
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Pressable } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import TrackButtonsSection, { SectionSeparator } from "./TrackButtonsSection";
import TrackStackButton from "./TrackStackButton";
import OptionStackButton from "../components/OptionStackButton";
import OneTimeActionButton from "../components/OneTimeActionButton";
import TrackTooltip, { TooltipArrowPosition } from "components/TrackTooltip";

interface Props {
  Action_Tapped_Analytics:()=>void;
  onPressCompostAction: (item: any) => void;
  onPressEWasteAction: (item:any) => void;
  OnPressOHMAction: (item:any) => void;
  OnPressPlantBased: (item: any) => void;
  handlePlantBaseActionCompleteion: (item: any) => void;
  TrackingTooltipState?:boolean;
  handleTransitCompleteion: (item: any) => void;
  handleCompostCompleteion: (item: any) => void;
  onCloseCompostTooltip:()=>void;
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
  isTooltipActive: boolean;
  isTooltipActiveforSprout:boolean;
  Tooltiptitle?:any;
  Tooltipbody?:any;
  TooltipbuttonText?:any;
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
  onCloseCompostTooltip,
  handleTransitCompleteion,
  TrackingTooltipState,
  CompostNoCompleteion,
  Tooltiptitle,
  Tooltipbody,
  TooltipbuttonText,
  isTooltipActiveforSprout,
  PlantLoading,
  TransitLoading,
  PlantBaseActionCompleteion,
  CompostLoading,
  DailyAction,
  OneTimeActionText,
  DailyActionData,
  OnetimeData,
  TranitNoCompleteion,
  isTooltipActive,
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
  const handleCompostTooltip=()=>{
    onCloseCompostTooltip();
  }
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
    return (
      <>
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
            key={id}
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
            key={id}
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
            key={id}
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
            key={id}
          />
        )}
        <SectionSeparator />
      </>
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
      <>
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
            key={id}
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
            key={id}
          />
        )}
        <SectionSeparator />
      </>
    );
  };

  return (
    <View
      style={[
        { marginTop: 15, backgroundColor: Colors.white },
        isTooltipActiveforSprout ? { zIndex: 1,backgroundColor: "rgba(37, 55, 56, 0.01)" } : null,
      ]}
    >
      <View style={styles.container}>
       <TrackButtonsSection titleText={DailyAction}>
          <FlatList
          contentContainerStyle={{paddingHorizontal:15}}
            data={DailyActionData}
            renderItem={({ item }) => renderItem({ item })}
            keyExtractor={(item) => item.id}
          />
          <SectionSeparator />
        </TrackButtonsSection>
        <View style={[isTooltipActive ? { zIndex: 1,backgroundColor: "rgba(37, 55, 56, 0.5)" } : null,{}]}>
        {isTooltipActive && (
          <View
           style={{position: "absolute",zIndex: 1, right: 30}}
           >
            <TrackTooltip
              title={Tooltiptitle}
              body={Tooltipbody}
              buttonText={TooltipbuttonText}
              onClose={handleCompostTooltip}
              arrowPosition={TooltipArrowPosition.RIGHT_TOP}
              OneTimeAction={true}
            />
            
          </View>
        )}
        {/* <Pressable style={{zIndex:9999,position:'absolute',top:'-150%'}} onPress={()=>{alert("111")}}><Text>12222</Text></Pressable> */}
       <TrackButtonsSection titleText={OneTimeActionText}>
          <FlatList
            contentContainerStyle={{paddingHorizontal:15}}
            data={OnetimeData}
            renderItem={({ item }) => renderItemOnetime({ item })}
            keyExtractor={(item) => item.id}
          />
        </TrackButtonsSection>
        </View>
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
    // paddingHorizontal: 15,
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
