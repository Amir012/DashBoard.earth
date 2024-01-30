import React from "react";

import Colors from "constants/Colors";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { LanguageTranslation } from "utils/LanguageData";
import TooltipFrameLeft from "../assets/svg/TooltipFrameLeft.svg";
import TooltipFrameRight from "../assets/svg/TooltipFrameRight.svg";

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
  return (
    <View>
      {arrowPosition === TooltipArrowPosition.LEFT ? (
        <View style={{width: 241, height: 223, borderWidth: 1}}>
            <TooltipFrameLeft width={241} height={223} />
        </View>
      ) : null}
      {arrowPosition === TooltipArrowPosition.RIGHT ? (
        <TooltipFrameRight  width={241} height={223} style={{borderWidth: 1}} />
      ) : null}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  tooltipContainer: {
    position: "absolute",
    top: 8,
    width: 240,
    borderRadius: 10,
  },
  arrowContainer: { flexDirection: "row", width: 240 },
  compostActionToolTip: {
    flex: 1,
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
  compostActionToolTipBodyText: { textAlign: "center" },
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
    fontSize: 12,
    fontWeight: "600",
    lineHeight: 18,
    paddingLeft: 5,
  },
});

export default TrackTooltip;
