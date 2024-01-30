import React, { FC } from "react";
import { StyleSheet, View, Text } from "react-native";
import TrackingAction from "screens/Compost/CompostHomeScreen/Component/TrackingAction";
import { getCurrentDimensions } from "utils/layout";
import CompostTooltip from "./CompostTooltip";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useUserSettings } from "context/UserProvider";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useScreenHeight from "./UserscreenHeight";
import TrackingActions from "screens/Compost/CompostHomeScreen/Component/TrackingActions";
import TrackTooltip, { TooltipArrowPosition } from "./TrackTooltip";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

export enum TooltipStep {
  SPROUTS = "sprouts",
  COMPOST = "compost",
  E_WASTE = "e-waste",
}

interface Props {
  onTooltipClose: () => void;
  step: TooltipStep;
}

const CompostActionTooltip: FC<Props> = ({ onTooltipClose, step }) => {
  const { compostTooltipPosition, compostTooltipOffset } = useUserSettings();
  const insets = useSafeAreaInsets();
  const isScreenHeightLessThan700 = useScreenHeight();
  const language = useRecoilValue(LanguageData);

  return (
    <View style={[StyleSheet.absoluteFill, styles.tooltipContainer]}>
      <View
        style={{
          height: insets.top + 45,
          backgroundColor:
            step === TooltipStep.SPROUTS
              ? "transparent"
              : "rgba(128, 128, 128, 0.5)",
        }}
      ></View>
      <View
        style={{
          height: isScreenHeightLessThan700 ? 280 : 310,
          backgroundColor: "rgba(128, 128, 128, 0.5)",
          zIndex: 1,
        }}
      >
        <Text
          style={
            isScreenHeightLessThan700
              ? {
                  opacity: 0,
                  width: "100%",
                  paddingVertical: 16,
                  paddingHorizontal: "10%",
                  alignSelf: "center",
                  textAlign: "center",
                  ...Typography.gilroysemi_24_line28,
                }
              : {
                  opacity: 0,
                  width: "100%",
                  paddingVertical: 16,
                  paddingHorizontal: "10%",
                  alignSelf: "center",
                  textAlign: "center",
                  ...Typography.gilroy_semibold28,
                }
          }
        >
          {LanguageTranslation("TRACK_TAB_HEADER", language)}
        </Text>
        <View
          style={{
            height: isScreenHeightLessThan700 ? 280 : 310,
            zIndex: 1,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              width: "100%",
              marginTop: 28,
              justifyContent: "space-evenly",
            }}
          >
            <TrackingAction
              onPressAction={() => {}}
              titleText={
                LanguageTranslation("TRACK_COMPOST_BUTTON", LanguageData) ||
                "Compost"
              }
              descriptionText={
                LanguageTranslation("TRACK_COMPOST_SPROUT", LanguageData) ||
                "+1 sprout"
              }
            />
            <TrackingAction
              onPressAction={() => {}}
              titleText={
                LanguageTranslation("TRACK_EWASTE_BUTTON", LanguageData) ||
                "Recycle e-waste"
              }
              descriptionText={
                LanguageTranslation("TRACK_EWASTE_SPROUTS", LanguageData) ||
                "Completed!"
              }
            />
          </View>
        </View>
        {step === TooltipStep.SPROUTS && (
            <View style={{ position: "absolute", right: 10, top: -10, zIndex: 1 }}>
              <TrackTooltip
                title={LanguageTranslation("TOOLTIP_SPROUTS_HEADER", language) || "Earn sprouts, get rewarded"}
                body={LanguageTranslation("TOOLTIP_SPROUTS_BODY", language) || "For every positive climate action you track in the app you’ll earn sprouts. One sprout is one entry in our weekly giveaway!"}
                buttonText={LanguageTranslation("TOOLTIP_SPROUTS_CTA", language) || "Next"}
                onClose={() => {}}
                arrowPosition={TooltipArrowPosition.RIGHT}
              />
            </View>
          )}

          {step === TooltipStep.COMPOST && (
            <View style={{ position: "absolute", right: 40, bottom: 70, zIndex: 1 }}>
              <TrackTooltip
                title={LanguageTranslation("TOOLTIP_COMPOST_HEADER", language) || "Log your compost"}
                body={LanguageTranslation("TOOLTIP_COMPOST_BODY", language) || "Watch your impact grow and earn a sprout every time you compost. New to composting? We’ll help you get started."}
                buttonText={LanguageTranslation("TOOLTIP_COMPOST_CTA", language) || "Next"}
                onClose={() => {}}
                arrowPosition={TooltipArrowPosition.LEFT}
              />
            </View>
          )}

          {step === TooltipStep.E_WASTE && (
            <View style={{ position: "absolute", left: 40, bottom: 70, zIndex: 1 }}>
              <TrackTooltip
                 title={LanguageTranslation("TOOLTIP_EWASTE_HEADER", language) || "Recycle your e-waste"}
                 body={LanguageTranslation("TOOLTIP_EWASTE_BODY", language) || "Earn 20 sprouts toward our weekly raffle when you recycle your e-waste. Not sure how? We can help."}
                 buttonText={LanguageTranslation("TOOLTIP_EWASTE_CTA", language) || "Next"}
                onClose={() => {}}
                arrowPosition={TooltipArrowPosition.RIGHT}
              />
            </View>
          )}
      </View>
      <View
        style={{ flex: 1, backgroundColor: "rgba(128, 128, 128, 0.5)" }}
      ></View>
    </View>
  );
};

const styles = StyleSheet.create({
  tooltipContainer: {},
  fakeCompostAction: {
    position: "absolute",
    width: "100%",
  },
  touchable: {
    width: "100%",
    height: "100%",
  },
  tooltip: {
    position: "absolute",
    width: "100%",
  },
});

export default CompostActionTooltip;
