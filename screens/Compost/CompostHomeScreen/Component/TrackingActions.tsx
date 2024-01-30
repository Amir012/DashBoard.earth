import React from "react";
import { View, StyleSheet, ImageBackground, Text } from "react-native";
import TrackingAction from "./TrackingAction";
import useScreenHeight from "components/UserscreenHeight";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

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
        {trackingComplete ? (
          <ImageBackground
            source={require("../../../../assets/images/PostCompostCircle.png")}
            style={styles.circleImage}
          />
        ) : (
          <TrackingAction
            onPressAction={onPressCompostAction}
            titleText={titleCompostText}
            descriptionText={descriptionCompostText}
          />
        )}
        {EWasteComplete ? (
          <ImageBackground
            source={require("../../../../assets/images/PostEWaste.png")}
            style={styles.circleImage}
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
  );
};

export default TrackingActions;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    marginTop: 28,
    justifyContent: "space-evenly",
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
