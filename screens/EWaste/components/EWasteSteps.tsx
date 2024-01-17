import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";

const EWasteSteps = ({ onBackPress, headerText, step1Text }) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: 21 }}>
      <View style={{ backgroundColor: "transparent" }}>
        <TouchableOpacity style={{}} onPress={onBackPress}>
          <BackIcon />
        </TouchableOpacity>
      </View>
      <View style={{ paddingTop: 31, alignItems: "center" }}>
        <Text
          style={{ fontFamily: "gilroy-bold", fontSize: 28, fontWeight: "700" }}
        >
          {headerText}
        </Text>
      </View>
      <View style={{ paddingTop: 30 }}>
        <View
          style={{
            backgroundColor: "#EEEFEF",
            borderRadius: 8,
            width: "100%",
            paddingHorizontal: 14,
            paddingVertical: 12,
          }}
        >
          <View>
            <Text
              style={{
                color: "#253837",
                fontSize: 14,
                fontWeight: "600",
                lineHeight: 16.8,
              }}
            >
              {step1Text}
            </Text>
            <Text>
              
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EWasteSteps;
