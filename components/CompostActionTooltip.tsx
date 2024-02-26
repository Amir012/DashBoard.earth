import React, { FC, useEffect, useState } from "react";
import { StyleSheet, View, Text, Platform, Dimensions } from "react-native";
import TrackingAction from "screens/Compost/CompostHomeScreen/Component/TrackingAction";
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

export enum TooltipStep {
  SPROUTS = "sprouts",
  COMPOST = "compost",
  E_WASTE = "e-waste",
  COMPOST_ONBOARDING = "compost_onboarding",
}

interface Props {
  onTooltipClose: () => void;
  step: TooltipStep;
}

const CompostActionTooltip: FC<Props> = ({ onTooltipClose, step }) => {
  const insets = useSafeAreaInsets();
  const isScreenHeightLessThan700 = useScreenHeight();
  const language = useRecoilValue(LanguageData);
  const [currentStep, setCurrentStep] = useState<TooltipStep>(step);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const frame = useSafeAreaFrame();
  const defaultHeaderHeight = getDefaultHeaderHeight(frame, false, insets.top);

  const onCloseSprotsTooltip = () => {
    analyticsService.track({
      event: "clicked_tooltip_1",
      userId: loggedInUserId,
    });
    setCurrentStep(TooltipStep.COMPOST);
  };

  const onCloseCompostTooltip = () => {
    analyticsService.track({
      event: "clicked_tooltip_2",
      userId: loggedInUserId,
    });
    setCurrentStep(TooltipStep.E_WASTE);
  };

  const onCloseEWasteTooltip = () => {
    analyticsService.track({
      event: "clicked_tooltip_3",
      userId: loggedInUserId,
    });
    onTooltipClose();
  };

  const onCloseCompostOnboardingTooltip = () => {
    onTooltipClose();
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <View
        style={{
          height: defaultHeaderHeight,
          backgroundColor:
            currentStep === TooltipStep.SPROUTS
              ? "transparent"
              : "rgba(128, 128, 128, 0.5)",
        }}
      ></View>
      <View
        style={{
          zIndex: 1,
        }}
      >
        <View>
          <Text
            style={[
              isScreenHeightLessThan700 ? styles.textSmall : styles.textLarge,
            ]}
          >
            {LanguageTranslation("TRACK_TAB_HEADER", language)}
          </Text>
          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: "rgba(128, 128, 128, 0.5)", zIndex: 1 },
            ]}
          />
        </View>

        <View style={styles.actionContainer}>
          <View style={styles.actions}>
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                justifyContent: "center",
                zIndex:
                  currentStep === TooltipStep.COMPOST ||
                  currentStep === TooltipStep.COMPOST_ONBOARDING
                    ? 2
                    : 1,
              }}
            >
              <TrackingAction
                isInsideTooltip={true}
                onPressAction={() => {}}
                titleText={
                  LanguageTranslation("TRACK_COMPOST_BUTTON", language) ||
                  "Compost"
                }
                descriptionText={
                  LanguageTranslation("TRACK_COMPOST_SPROUT", language) ||
                  "+1 sprout"
                }
              />
            </View>
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                justifyContent: "center",
                zIndex: currentStep === TooltipStep.E_WASTE ? 2 : 1,
              }}
            >
              <TrackingAction
                isInsideTooltip={true}
                onPressAction={() => {}}
                titleText={
                  LanguageTranslation("TRACK_EWASTE_BUTTON", language) ||
                  "Recycle e-waste"
                }
                descriptionText={
                  LanguageTranslation("TRACK_EWASTE_SPROUTS", language) ||
                  "Completed!"
                }
              />
            </View>
            <View
              style={[
                StyleSheet.absoluteFill,
                { backgroundColor: "rgba(128, 128, 128, 0.5)", zIndex: 1 },
              ]}
            />
          </View>
        </View>
        {currentStep === TooltipStep.SPROUTS && (
          <View style={styles.tooltipSprouts}>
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
              arrowPosition={TooltipArrowPosition.RIGHT}
            />
          </View>
        )}

        {currentStep === TooltipStep.COMPOST && (
          <View style={styles.tooltipCompost}>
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
              arrowPosition={TooltipArrowPosition.LEFT}
            />
          </View>
        )}

        {currentStep === TooltipStep.E_WASTE && (
          <View style={styles.tooltipEWaste}>
            <TrackTooltip
              title={
                LanguageTranslation("TOOLTIP_EWASTE_HEADER", language) ||
                "Recycle your e-waste"
              }
              body={
                LanguageTranslation("TOOLTIP_EWASTE_BODY", language) ||
                "Earn 20 sprouts toward our weekly raffle when you recycle your e-waste. Not sure how? We can help."
              }
              buttonText={
                LanguageTranslation("TOOLTIP_EWASTE_CTA", language) || "Next"
              }
              onClose={onCloseEWasteTooltip}
              arrowPosition={TooltipArrowPosition.RIGHT}
            />
          </View>
        )}

        {currentStep === TooltipStep.COMPOST_ONBOARDING && (
          <View style={styles.tooltipCompost}>
            <TrackTooltip
              title={
                LanguageTranslation("TOOLTIP_COMPOST1_HEADER", language) ||
                "It's easy to log your compost!"
              }
              body={
                LanguageTranslation("TOOLTIP_COMPOST1_BODY", language) ||
                "Every day, tap this button if you've kept your food scraps out of the trash, used your green bin, or dropped off your scraps for composting."
              }
              buttonText={
                LanguageTranslation("TOOLTIP_COMPOST1_CTA", language) || "Next"
              }
              onClose={onCloseCompostOnboardingTooltip}
              arrowPosition={TooltipArrowPosition.LEFT}
            />
          </View>
        )}
      </View>
      <View style={styles.footer}></View>
    </View>
  );
};
const screenDimensions = Dimensions.get('window');
const isTallScreen = screenDimensions.height > 850;
const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    width: "100%",
    paddingTop: isTallScreen ? 23 : 28,
  },
  actionContainer: {
    flexDirection: "row",
    width: "100%",
    zIndex: 1,
  },
  footer: {
    flex: 1,
    backgroundColor: "rgba(128,128,128,0.5)",
  },
  tooltipEWaste: {
    position: "absolute",
    right: 45,
    top: 280,
    zIndex: 1,
  },
  tooltipCompost: {
    position: "absolute",
    left: 45,
    top: 280,
    zIndex: 2,
  },
  tooltipSprouts: {
    position: "absolute",
    right: 10,
    top: -10,
    zIndex: 1,
  },
  textLarge: {
    opacity: 0,
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    textAlign: "center",
    ...Typography.gilroy_semibold28,
  },
  textSmall: {
    opacity: 0,
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: "10%",
    alignSelf: "center",
    textAlign: "center",
    ...Typography.gilroysemi_24_line28,
  },
  tooltip: {
    position: "absolute",
    width: "100%",
  },
});

export default CompostActionTooltip;
