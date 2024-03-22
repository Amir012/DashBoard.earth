import React, { FC, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  LayoutChangeEvent,
} from "react-native";
import useScreenHeight from "./UserscreenHeight";
import TrackTooltip, { TooltipArrowPosition } from "./TrackTooltip";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import Typography from "constants/Typography";
import { analyticsService } from "services/analytics";
import { getDefaultHeaderHeight } from "@react-navigation/elements";
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { useUserSettings } from "context/UserProvider";

export enum TooltipStep {
  SPROUTS = "sprouts",
  COMPOST = "compost",
}

interface Props {
  onTooltipClose: () => void;
  step: TooltipStep;
}

const CompostActionTooltip: FC<Props> = ({ onTooltipClose }) => {
  const insets = useSafeAreaInsets();
  const isScreenHeightLessThan700 = useScreenHeight();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const frame = useSafeAreaFrame();
  const defaultHeaderHeight = getDefaultHeaderHeight(frame, false, insets.top);
  const [headerHeight, setHeaderHeight] = useState(0);
  const { setTooltipStep, tooltipStep } = useUserSettings();

  const onCloseSprotsTooltip = () => {
    analyticsService.track({
      event: "clicked_tooltip_1",
      userId: loggedInUserId,
    });
    setTooltipStep(TooltipStep.COMPOST);
  };

  const onCloseCompostTooltip = () => {
    analyticsService.track({
      event: "clicked_tooltip_2",
      userId: loggedInUserId,
    });
    onTooltipClose();
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <View
        style={{
          zIndex: 1,
        }}
      >
        <View
          onLayout={(event: LayoutChangeEvent) => {
            const { height } = event.nativeEvent.layout;
            setHeaderHeight(height);
          }}
        >
          <Text
            style={[
              isScreenHeightLessThan700
                ? styles.featuredforsmallDevice
                : styles.featured,
            ]}
            numberOfLines={3}
          >
            {LanguageTranslation("TRACK_TAB_HEADER", language)}
          </Text>
        </View>
        {tooltipStep === TooltipStep.SPROUTS && (
          <View
            style={{
              position: "absolute",
              right: 10,
              top: defaultHeaderHeight,
              zIndex: 1,
            }}
          >
            <TrackTooltip
              title={
                LanguageTranslation("TOOLTIP_SPROUTS_HEADER", language) ||
                "Earn sprouts, get rewarded"
              }
              body={
                LanguageTranslation("TOOLTIP_SPROUTS_BODY", language) ||
                "For every positive climate action you track in the app you'll earn sprouts. One sprout is one entry in our weekly giveaway!"
              }
              buttonText={
                LanguageTranslation("TOOLTIP_SPROUTS_CTA", language) || "Next"
              }
              onClose={onCloseSprotsTooltip}
              arrowPosition={TooltipArrowPosition.RIGHT_TOP}
            />
          </View>
        )}

        {headerHeight > 0 && tooltipStep === TooltipStep.COMPOST && (
          <View
            style={[styles.tooltipCompost, { top: insets.top - 20, right: 25 }]}
          >
            <TrackTooltip
              title={
                LanguageTranslation("TOOLTIP_COMPOST_HEADER", language) ||
                "Log your compost"
              }
              body={
                LanguageTranslation("TOOLTIP_COMPOST_BODY", language) ||
                "Watch your impact grow and earn a sprout every time you compost. New to composting? We'll help you get started."
              }
              buttonText={
                LanguageTranslation("TOOLTIP_COMPOST_CTA", language) || "Next"
              }
              onClose={onCloseCompostTooltip}
              arrowPosition={TooltipArrowPosition.RIGHT_BOTTOM}
            />
          </View>
        )}
      </View>
      {tooltipStep === TooltipStep.COMPOST && (
        <View
          style={{
            position: "absolute",
            top: 0,
            width: "100%",
            backgroundColor: "rgba(128, 128, 128, 0.5)",
            height: defaultHeaderHeight,
          }}
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  tooltipCompost: {
    position: "absolute",
    zIndex: 3,
  },
  featuredforsmallDevice: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    color: Colors.primaryGround900,
    textAlign: "center",
    opacity: 0,
    ...Typography.gilroysemi_24_line28,
  },
  featured: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    color: Colors.primaryGround900,
    textAlign: "center",
    opacity: 0,
    ...Typography.gilroy_semibold28,
  },
});

export default CompostActionTooltip;
