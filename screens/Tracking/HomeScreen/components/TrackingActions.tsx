import React from "react";
import { View, StyleSheet, Text, FlatList } from "react-native";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import TrackButtonsSection, { SectionSeparator } from "./TrackButtonsSection";
import TrackStackButton from "./TrackStackButton";
import OptionStackButton from "../components/OptionStackButton";

interface Props {
  onPressCompostAction: () => void;
  onPressEWasteAction: () => void;
  OnPressOHMAction: () => void;
  OnPressPlantBased: (item: any) => void;
  handlePlantBaseActionCompleteion:()=>void;
  titleCompostText: string;
  descriptionCompostText: string;
  titleEWasteText: string;
  descriptionEWasteText: string;
  trackingComplete?: boolean;
  EWasteComplete?: boolean;
  CompostActionHeading?: string;
  CompostCompleteionTitle: string;
  CompostCompleteiondesc: string;
  EWasteCompleteionText: string;
  EWasteCompleteionText2: string;
  CompostLoading?: boolean;
  DailyAction?: any;
  OneTimeActionText?: any;
  OHMCompletion?: boolean;
  OHMtitle: string;
  OHMdesc: string;
  OHMCompletionTitle: string;
  OHMCompletiondesc: string;
  CompostActionIcon?: any;
  PlantBasedTitle: string;
  PlantBasedDesc: string;
  DailyActionData?: any;
  OnetimeData?:any;
  PlantBasedData?:any;
  TransitData?:any;
  PlantBaseActionCompleteion?:any;
}

const TrackingActions: React.FC<Props> = ({
  onPressCompostAction,
  onPressEWasteAction,
  OnPressOHMAction,
  OnPressPlantBased,
  handlePlantBaseActionCompleteion,
  PlantBaseActionCompleteion,
  PlantBasedData,
  titleCompostText,
  descriptionCompostText,
  titleEWasteText,
  descriptionEWasteText,
  trackingComplete,
  EWasteComplete,
  CompostActionHeading,
  CompostActionIcon,
  CompostCompleteionTitle,
  CompostCompleteiondesc,
  EWasteCompleteionText,
  EWasteCompleteionText2,
  CompostLoading,
  DailyAction,
  OneTimeActionText,
  OHMCompletion,
  OHMtitle,
  OHMdesc,
  OHMCompletionTitle,
  OHMCompletiondesc,
  PlantBasedTitle,
  PlantBasedDesc,
  TransitData,
  DailyActionData,
  OnetimeData,
}) => {
  const isScreenHeightLessThan700 = useScreenHeight();
  const handleNavigation = (item: any) => {
    item?.dataTags?.map((tag: string) => {
      switch (tag) {
        case "OhmconnectMVP":
          return OnPressOHMAction();
        case "E-waste MVP":
          return onPressEWasteAction();
        case "compost-mvp":
          return onPressCompostAction();
          case "plant-based-meals":
            return OnPressPlantBased(item);
        default:
          return null;
      }
    });
  };
  const renderItem = ( { item }: { item: any } ) => {
    const { id, rewardAmount, actionCompleted, localeString,onBoardingCompleted, dataTags,completedActionText } = item;

    return (
<>
  {(dataTags.includes("plant-based-meals")) && onBoardingCompleted || (dataTags.includes("transit-action")&&onBoardingCompleted)? (
    <OptionStackButton
      loading={false}
      CompostActionIcon={onBoardingCompleted}
      titleText={localeString?.title}
      subTitleText={"+" + rewardAmount + " " + localeString?.rewardAmountText}
      CompletedStateText={completedActionText}
      completed={actionCompleted ?actionCompleted:(PlantBaseActionCompleteion?PlantBaseActionCompleteion:null)}
      onPress={() => handleNavigation(item)}
      OnPressNo={handlePlantBaseActionCompleteion}
      key={id}
      />
  ) : (
    <TrackStackButton
      loading={false}
      CompostActionIcon={onBoardingCompleted}
      titleText={localeString?.title}
      CompletedStateText={completedActionText}
      subTitleText={"+" + rewardAmount + " " + localeString?.rewardAmountText}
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
    <View style={{ height: "100%" }}>
      <Text
        style={
          isScreenHeightLessThan700
            ? styles.featuredforsmallDevice
            : styles.featured
        }
        numberOfLines={3}
      >
        {CompostActionHeading}
      </Text>
      <View style={styles.container}>
        <TrackButtonsSection titleText={DailyAction}>
          <FlatList
            data={DailyActionData}
            renderItem={({ item }) => renderItem({ item })}
            keyExtractor={(item) => item.id}
          />
          <SectionSeparator />
        </TrackButtonsSection>
        <TrackButtonsSection titleText={OneTimeActionText}>
        <FlatList
            data={OnetimeData}
            renderItem={({ item }) => renderItem({ item })}
            keyExtractor={(item) => item.id}
          />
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
    marginTop: 28,
    paddingHorizontal: 15,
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
