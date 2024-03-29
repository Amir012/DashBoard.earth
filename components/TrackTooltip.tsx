import React, { useCallback } from "react";

import Colors from "constants/Colors";
import { View, StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import TooltipTopArrow from "assets/svg/TooltipTopArrow.svg";
import TooltipTopArrow1 from "assets/svg/TooltipTopArrow1.svg";
import Typography from "constants/Typography";
import { V } from "@storybook/react-native/dist/View-425d6066";
export enum TooltipArrowPosition {
  LEFT_TOP = "left-top",
  RIGHT_TOP = "right-top",
  LEFT_BOTTOM = "left-bottom",
  RIGHT_BOTTOM = "right-bottom",
}

interface Props {
  onClose: () => void;
  title: string;
  body: string;
  buttonText: string;
  arrowPosition?: TooltipArrowPosition;
  OneTimeAction?: boolean;
}

interface TooltipOveralyProps {
  style?: ViewStyle;
}

export const TooltipOveraly = ({style}: TooltipOveralyProps) => {
  return (
    <View
      style={[
        {
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: "rgba(37, 55, 56, 0.8)",
        }, style
      ]}
    />
  );
};

const TrackTooltip = ({
  onClose,
  arrowPosition,
  title,
  body,
  buttonText,
  OneTimeAction,
}: Props) => {
  const getArrowPosition = useCallback(() => {
    switch (arrowPosition) {
      case TooltipArrowPosition.LEFT_TOP:
        return { top: -18, left: 18 };
      case TooltipArrowPosition.RIGHT_TOP:
        return { top: -18, right: 18 };
      case TooltipArrowPosition.LEFT_BOTTOM:
        return { bottom: -23, left: 18, transform: [{ rotate: "180deg" }] };
      case TooltipArrowPosition.RIGHT_BOTTOM:
        return { bottom: -23, right: 18, transform: [{ rotate: "180deg" }] };
      default:
        return { top: 0, left: 18 };
    }
  }, [arrowPosition]);

  const arrowPositionStyle = getArrowPosition();

  return (
    <View style={styles.container}>
      <View
        style={
          OneTimeAction
            ? styles.tooltipContainerForOneTimeAction
            : styles.tooltipContainer
        }
      >
        <View style={styles.compostActionToolTip}>
          <View>
            <Text style={styles.compostActionToolTipHeader}>{title}</Text>
          </View>
          <View style={styles.compostActionToolTipBody}>
            <Text style={styles.compostActionToolTipBodyText}>{body}</Text>
          </View>
          <View style={styles.compostActionToolTipAction}>
            <TouchableOpacity
              style={styles.compostActionToolTipButton}
              onPress={onClose}
            >
              <Text style={styles.compostActionToolTipButtonText}>
                {buttonText}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={[{ position: "absolute" }, arrowPositionStyle]}>
        <TooltipTopArrow1 />
        <View
          style={{
            position: "absolute",
            bottom: 0,
            width: 53,
            height: 2,
            backgroundColor: Colors.white,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 5,
  },
  tooltipContainerForOneTimeAction: {
    width: 209,
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderColor: "#9B9B9B",
    borderWidth: 1,
  },
  tooltipContainer: {
    width: 240,
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderColor: "#9B9B9B",
    borderWidth: 1,
    paddingBottom: 10,
  },
  arrowContainer: { flexDirection: "row", width: 240 },
  compostActionToolTip: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  compostActionToolTipContent: {
    borderRadius: 10,
  },
  compostActionToolTipHeader: {
    fontFamily: "gilroy-bold",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
    color: Colors.primaryGround900,
  },
  compostActionToolTipBody: {
    paddingTop: 8,
  },
  compostActionToolTipBodyText: {
    paddingHorizontal: 9,
    textAlign: "left",
    ...Typography.gilorymedium_14_line18,
    color: Colors.primaryGround900,
  },
  compostActionToolTipAction: { paddingTop: 12 },
  compostActionToolTipButton: {
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 30,
    width: 150,
    backgroundColor: Colors.primaryGround900,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  compostActionToolTipButtonText: {
    color: Colors.white,
    ...Typography.gilorysemi_12_line18,
    paddingLeft: 5,
  },
});

export default TrackTooltip;
