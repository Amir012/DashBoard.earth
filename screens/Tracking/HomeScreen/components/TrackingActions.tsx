import React from "react";
import { View, StyleSheet, Text } from "react-native";
import TrackingAction from "./TrackingAction";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import CircleImageView from "./CompleteionImageForTrack";
import TrackButtonsSection, { SectionSeparator } from "./TrackButtonsSection";
import TrackStackButton from "./TrackStackButton";

interface Props {
  onPressCompostAction: () => void;
  onPressEWasteAction: () => void;
  titleCompostText: string;
  descriptionCompostText: string;
  titleEWasteText: string;
  descriptionEWasteText: string;
  trackingComplete?: boolean;
  EWasteComplete?: boolean;
  CompostActionHeading?: string;
  CompostCompleteionText?: String;
  CompostCompleteionText2?: String;
  EWasteCompleteionText?: String;
  EWasteCompleteionText2?: String;
  CompostLoading?: boolean;
  DailyAction?: any;
  OneTimeActionText?: any;
  ElectricityCompletion?: boolean;
  Electricitytitle?: String;
  Electricitydesc?: String;
  ElectricityCompletionTitle?: String;
  ElectricityCompletiondesc?: String;
}

const TrackingActions: React.FC<Props> = ({
  onPressCompostAction,
  onPressEWasteAction,
  titleCompostText,
  descriptionCompostText,
  titleEWasteText,
  descriptionEWasteText,
  trackingComplete,
  EWasteComplete,
  CompostActionHeading,
  CompostCompleteionText,
  CompostCompleteionText2,
  EWasteCompleteionText,
  EWasteCompleteionText2,
  CompostLoading,
  DailyAction,
  OneTimeActionText,
  ElectricityCompletion,
  Electricitytitle,
  Electricitydesc,
  ElectricityCompletionTitle,
  ElectricityCompletiondesc,
}) => {
  const isScreenHeightLessThan700 = useScreenHeight();
  return (
    <View style={{ height: "100%" }}>
      <Text
        style={
          isScreenHeightLessThan700
            ? styles.featuredforsmallDevice
            : styles.featured
        }
      >
        {CompostActionHeading}
      </Text>
      <View style={styles.container}>
        <TrackButtonsSection titleText={DailyAction}>
          <TrackStackButton
            titleText={titleCompostText}
            subTitleText={titleCompostText}
            completed={trackingComplete ?? false}
            onPress={onPressCompostAction}
          />
          <SectionSeparator />
        </TrackButtonsSection>
        <TrackButtonsSection titleText={OneTimeActionText}>
          <TrackStackButton
            titleText={titleEWasteText}
            subTitleText={descriptionEWasteText}
            completed={EWasteComplete ?? false}
            onPress={onPressEWasteAction}
          />
          <SectionSeparator />
          <TrackStackButton
            titleText={"Lower your energy bill"}
            subTitleText={"+1 sprout daily"}
            completed={true}
            onPress={() => {}}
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
