import React from "react";

import Colors from "constants/Colors";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import TooltipTopArrow from "assets/svg/TooltipTopArrow.svg";
import TooltipTopArrow1 from "assets/svg/TooltipTopArrow1.svg";
import Typography from "constants/Typography";
export enum TooltipArrowPosition {
  LEFT = "left",
  RIGHT = "right",
}

interface Props {
  onClose: () => void;
  title: string;
  body: string;
  buttonText: string;
  arrowPosition?: TooltipArrowPosition;
}

const TrackTooltip = ({
  onClose,
  arrowPosition,
  title,
  body,
  buttonText,
}: Props) => {
  const arrowPositionStyle =
    arrowPosition === TooltipArrowPosition.LEFT
      ? { top: 0, left: 18 }
      : { top: 0, right: 18 };

  return (
    <View style={{ paddingTop: 23 }}>
      <View style={styles.tooltipContainer}>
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
  tooltipContainer: {
    width: 240,
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderColor: "#9B9B9B",
    borderWidth: 1,
  },
  arrowContainer: { flexDirection: "row", width: 240 },
  compostActionToolTip: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 17,
    paddingVertical: 20,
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
  compostActionToolTipBodyText: { textAlign: "center",...Typography.gilorymedium_14_line18,color:Colors.primaryGround900 },
  compostActionToolTipAction: { paddingTop: 12 },
  compostActionToolTipButton: {
    paddingVertical: 8,
    paddingHorizontal: 32,
    borderRadius: 30,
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
