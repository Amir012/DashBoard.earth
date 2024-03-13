import React, { FC, useEffect, useState } from "react";
import { StyleSheet, View, Text, Platform, Dimensions } from "react-native";
import TrackingAction from "screens/Tracking/HomeScreen/components/TrackingAction";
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
  OHM = "ohm",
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
  const [TextLength,setTextLength]=useState(false);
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
    setCurrentStep(TooltipStep.OHM);
  };
  const onCloseOHMTooltip = () => {
    analyticsService.track({
      event: "clicked_tooltip_ohmconnect",
      userId: loggedInUserId,
    });
    onTooltipClose();
  };

  const onCloseCompostOnboardingTooltip = () => {
    onTooltipClose();
  };
let HeadingText= LanguageTranslation("TRACK_TAB_HEADER",language)
 useEffect(()=>{
  if(HeadingText?.length<=24){
    setTextLength(true);
  }
 },[HeadingText])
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
            numberOfLines={2}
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

          <View style={styles.actions}>
            <View
              style={{
                flex: 1,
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
              style={
               [styles.EWasteView,
                // {zIndex: currentStep === TooltipStep.E_WASTE ? 2 : 1,}
              ]
              }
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
                styles.OHMView,{flexDirection: "row",
                zIndex: currentStep === TooltipStep.OHM ? 2 : 0,}
              ]}
            >
              <TrackingAction
                isInsideTooltip={true}
                onPressAction={() => {}}
                titleText={
                  LanguageTranslation("TRACK_OHMCONNECT_BUTTON", language) ||
                  "Lower your energy bill"
                }
                descriptionText={
                  LanguageTranslation("TRACK_OHMCONNECT_SPROUTS", language) ||
                  "+20 Sprouts"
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
          <View style={[styles.tooltipCompost,{top: TextLength?185: 210,}]}>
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
          <View style={[styles.tooltipEWaste,{top:TextLength?287: 310,}]}>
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
              arrowPosition={TooltipArrowPosition.LEFT}
            />
          </View>
        )}
        {currentStep === TooltipStep.OHM && (
          <View style={[styles.tooltipOHM,{ top:TextLength?355: 380,}]}>
            <TrackTooltip
              title={
                LanguageTranslation("TOOLTIP_OHMCONNECT_HEADER", language) ||
                "Lower your energy bill"
              }
              body={
                LanguageTranslation("TOOLTIP_OHMCONNECT_BODY", language) ||
                "Save energy and money by being alerted when the grid is expensive and be rewarded for using less energy."
              }
              buttonText={
                LanguageTranslation("TOOLTIP_OHMCONNECT", language) || "Done"
              }
              onClose={onCloseOHMTooltip}
              arrowPosition={TooltipArrowPosition.LEFT}
            />
          </View>
        )}

        {currentStep === TooltipStep.COMPOST_ONBOARDING && (
          <View style={[styles.tooltipCompost,{top: TextLength?185: 210,}]}>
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
const screenDimensions = Dimensions.get("window");
const isTallScreen = screenDimensions.height;
const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    width: "100%",
    paddingTop:50
      // isTallScreen < 680
      //   ? 55
      //   : isTallScreen > 680 && isTallScreen < 750
      //   ? 60
      //   : isTallScreen > 750 && isTallScreen < 800
      //   ? 50
      //   : isTallScreen > 800 && isTallScreen < 830
      //   ? 55:
      //    isTallScreen > 830 && isTallScreen < 880
      //   ? 50
      //   : isTallScreen > 880 && isTallScreen < 900
      //   ? 55
      //   : 50,
  },
  EWasteView: {
    width: "100%",
    position: "absolute",
    top:
      isTallScreen < 680
        ? 155
        : isTallScreen > 680 && isTallScreen < 740
        ? 155
        : isTallScreen > 740 && isTallScreen < 880
        ? 150
        : isTallScreen > 880 && isTallScreen < 900
        ? 155
        : 150,
  },
  actionContainer: {
    width: "100%",
    zIndex: 1,
    flex:1,
  },
  OHMView: {
    width: "100%",
    position: "absolute",
    top:
      isTallScreen < 680
        ? 228
        : isTallScreen > 680 && isTallScreen < 750
        ? 228
        : isTallScreen > 750 && isTallScreen < 880
        ? 223
        : isTallScreen > 880 && isTallScreen < 900
        ? 228
        : 223,
  },
  footer: {
    flex: 1,
    backgroundColor: "rgba(128,128,128,0.5)",
  },
  tooltipEWaste: {
    position: "absolute",
    left: 25,
    zIndex: 3,
  },
  tooltipOHM: {
    position: "absolute",
    left: 25,
    zIndex: 3,
  },
  tooltipCompost: {
    position: "absolute",
    left: 25,
    zIndex: 3,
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
