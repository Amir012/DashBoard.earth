import React from "react";

import Colors from "constants/Colors";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";

interface Props {
  onClose: () => void;
}

const CompostTooltip = ({ onClose }: Props) => {
  const language = useRecoilValue(LanguageData);

  return (
    <View style={styles.container}>
      <View style={styles.tooltipContainer}>
        <View style={styles.compostActionToolTip}>
          <View>
            <Text style={styles.compostActionToolTipHeader}>
              {LanguageTranslation("MVP_TOOLTIP_1_HEADER", language)}
            </Text>
          </View>
          <View style={styles.compostActionToolTipBody}>
            <Text style={styles.compostActionToolTipBodyText}>
              {LanguageTranslation("MVP_TOOLTIP_1_BODY", language)}
            </Text>
          </View>
          <View style={styles.compostActionToolTipAction}>
            <TouchableOpacity
              style={styles.compostActionToolTipButton}
              onPress={onClose}
            >
              <Text style={styles.compostActionToolTipButtonText}>
                {LanguageTranslation("MVP_TOOLTIP_1_CTA", language)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.arrowContainer}>
        <View style={styles.arrow} />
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
    top: 19,
    width: 280,
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderColor: "#9B9B9B",
    borderWidth: 1,
  },
  arrowContainer: { flexDirection: "row", justifyContent: "center" },
  arrow: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: 25,
    borderRightWidth: 25,
    borderBottomWidth: 20,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#FFF",
  },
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

export default CompostTooltip;
