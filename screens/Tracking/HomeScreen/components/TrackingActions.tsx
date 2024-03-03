import React from "react";
import { View, StyleSheet, ImageBackground, Text, Image } from "react-native";
import TrackingAction from "./TrackingAction";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import CircleImageView from "./CompleteionImageForTrack";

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
  CompostLoading?:boolean;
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
  CompostLoading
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
        <View
          style={styles.action}
        >
          {trackingComplete ? (
            <CircleImageView
              completionHeading={CompostCompleteionText}
              completionText={CompostCompleteionText2}
            />
          ) : (
            <TrackingAction
              CompostLoading={CompostLoading}
              onPressAction={onPressCompostAction}
              titleText={titleCompostText}
              descriptionText={descriptionCompostText}
            />
          )}
        </View>
        <View
          style={styles.action}
        >
          {EWasteComplete ? (
            <CircleImageView
              completionHeading={EWasteCompleteionText}
              completionText={EWasteCompleteionText2}
            />
          ) : (
            <TrackingAction
              onPressAction={onPressEWasteAction}
              titleText={titleEWasteText}
              descriptionText={descriptionEWasteText}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default TrackingActions;

const styles = StyleSheet.create({
  action: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
  },
  container: {
    flexDirection: "row",
    width: "100%",
    marginTop: 28,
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
});
