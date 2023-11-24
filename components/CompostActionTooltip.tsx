import React, { FC } from "react";
import {
  StyleSheet,
  Touchable,
  View,
  TouchableWithoutFeedback,
} from "react-native";
import CompostAction from "screens/Beta/CompostHomeScreen/Component/CompostAction";
import { getCurrentDimensions } from "utils/layout";
import CompostTooltip from "./CompostTooltip";
import { TouchableOpacity } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUserSettings } from "context/UserProvider";

interface Props {
  onTooltipClose: () => void;
}

const CompostActionTooltip: FC<Props> = ({ onTooltipClose }) => {
  const { isSmallScreen } = getCurrentDimensions();
  const { compostTooltipPosition, compostTooltipOffset } = useUserSettings();
  console.log('isSmallScreen', isSmallScreen);
  console.log('compostTooltipPosition', compostTooltipPosition)

  return compostTooltipPosition !== undefined && compostTooltipOffset !== undefined ? (
    <View style={[StyleSheet.absoluteFill, styles.tooltipContainer]}>
      <View
        style={[
          styles.fakeCompostAction,
          {
            top: compostTooltipPosition + compostTooltipOffset,
          },
        ]}
      >
        <CompostAction isActive={false} />
      </View>
      <TouchableOpacity style={styles.touchable} onPress={onTooltipClose}>
        <View
          style={[
            styles.tooltip,
            {
              top: isSmallScreen
                ? compostTooltipPosition + compostTooltipOffset + 160
                : compostTooltipPosition + compostTooltipOffset + 210,
            },
          ]}
        >
          <CompostTooltip onClose={onTooltipClose} />
        </View>
      </TouchableOpacity>
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  tooltipContainer: {
    backgroundColor: "rgba(128, 128, 128, 0.5)",
  },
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
