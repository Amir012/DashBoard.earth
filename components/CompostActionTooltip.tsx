import React, { FC } from "react";
import { StyleSheet, View, Text } from "react-native";
import useScreenHeight from "./UserscreenHeight";
import TrackTooltip, {
  TooltipArrowPosition,
  TooltipOveraly,
} from "./TrackTooltip";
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
import { hasDynamicIsland } from "react-native-device-info";
import { TooltipStep } from "types/tooltip";
import TrackImageComponent from "screens/Tracking/HomeScreen/components/TrackImageComponent";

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
  const { setTooltipStep, tooltipStep, setFirstLaunchCompleted } =
    useUserSettings();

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
    setFirstLaunchCompleted();
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      {tooltipStep === TooltipStep.COMPOST && (
        <View
          style={{
            paddingTop: hasDynamicIsland()
              ? defaultHeaderHeight - 5
              : defaultHeaderHeight,
            zIndex: tooltipStep === TooltipStep.COMPOST ? 2 : 0,
          }}
        >
          <View style={{ opacity: 0 }}>
            <TrackImageComponent
              ImageTitle={LanguageTranslation("REWARDS_PRIZE_HEADER", language)}
              onInfoPress={() => {
              }}
              ImageBody={LanguageTranslation(
                "REWARDS_PRIZE_DESCRIPTION",
                language
              )}
              imageURL={require("../assets/images/TrackImage.png")}
              description={LanguageTranslation("HOME_SOCIAL_COUNTER", language)}
              filterdata={[]}
              compostCount={1}
              headerTextStyle={[
                isScreenHeightLessThan700
                  ? styles.featuredforsmallDevice
                  : styles.featured,
              ]}
            />
          </View>
          <View
            style={{
              position: "absolute",
              bottom: isScreenHeightLessThan700 ? 10 : 25,
              zIndex: 3,
              justifyContent: "flex-end",
              right: 30,
            }}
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
              arrowPosition={TooltipArrowPosition.RIGHT_BOTTOM}
              OneTimeAction={true}
            />
          </View>
        </View>
      )}
      {tooltipStep === TooltipStep.SPROUTS && (
        <View
          style={{
            position: "absolute",
            right: 10,
            top: hasDynamicIsland()
              ? defaultHeaderHeight + 11
              : defaultHeaderHeight + 16,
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
    </View>
  );
};
const styles = StyleSheet.create({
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
