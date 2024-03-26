import React, { FC, useEffect, useState } from "react";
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
import {
  getDefaultHeaderHeight,
  useHeaderHeight,
} from "@react-navigation/elements";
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

  console.log(isScreenHeightLessThan700);

  return (
    <View style={StyleSheet.absoluteFill}>
      <View
        style={{
          zIndex: 1,
          flex:1,
        }}
      >
        {tooltipStep === TooltipStep.SPROUTS && (
          <View
            style={{
              position: "absolute",
              right: 10,
              top: defaultHeaderHeight + 15,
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

        {tooltipStep === TooltipStep.COMPOST && (
          <View
            style={[styles.tooltipCompost, { top: isScreenHeightLessThan700? "62%":"56%", right: 30 }]}
          >
            <TrackTooltip
              title={
                LanguageTranslation("TOOLTIP_ACTIONS_HEADER", language) ||
                "Log your actions"
              }
              body={
                LanguageTranslation("TOOLTIP_ACTIONS_BODY", language) ||
                "Each day, you’ll tap these buttons to log your actions to earn sprouts."
              }
              buttonText={
                LanguageTranslation("TOOLTIP_ACTIONS_CTA", language) || "Done"
              }
              onClose={onCloseCompostTooltip}
              arrowPosition={TooltipArrowPosition.RIGHT_TOP}
              OneTimeAction={true}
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
            height: "23%",
          }}
        />
      )}
      {tooltipStep === TooltipStep.COMPOST && (
        <View
          style={styles.bottomBox}
        />
      )}
    </View>
  );
};
const screenDimensions = Dimensions.get("window");
const isTallScreen = screenDimensions.height;

const styles = StyleSheet.create({
  tooltipCompost: {
    position: "absolute",
    zIndex: 3,
   top:isTallScreen < 680
   ? '62%'
   : isTallScreen > 680 && isTallScreen < 750
   ? "70%"
   : isTallScreen > 750 && isTallScreen < 800
   ? "52%"
   : isTallScreen > 800 && isTallScreen < 830
   ? "56%"
   :isTallScreen > 830 && isTallScreen < 880
   ? "56%"
   : isTallScreen > 880 && isTallScreen < 900
   ? "56%"
   : "56%",
  },
  bottomBox:{
    position: "absolute",
    bottom:isTallScreen < 680
    ? '10%'
    : isTallScreen > 680 && isTallScreen < 750
    ? "8%"
    : isTallScreen > 750 && isTallScreen < 800
    ? "8%"
    : isTallScreen > 800 && isTallScreen < 830
    ? "10%":
     isTallScreen > 830 && isTallScreen < 880
    ? "10%"
    : isTallScreen > 880 && isTallScreen < 900
    ? "10%"
    : "10%",
    width: "100%",
    backgroundColor: "rgba(128, 128, 128, 0.5)",
    height:isTallScreen < 680
    ? '30%'
    : isTallScreen > 680 && isTallScreen < 750
    ? "26%"
    : isTallScreen > 750 && isTallScreen < 800
    ? "35%"
    : isTallScreen > 800 && isTallScreen < 830
    ? "35%":
     isTallScreen > 830 && isTallScreen < 880
    ? "35%"
    : isTallScreen > 880 && isTallScreen < 900
    ? "35%"
    : "35%",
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
