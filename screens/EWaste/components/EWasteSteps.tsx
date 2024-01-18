import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";

const EWasteSteps = ({
  onBackPress,
  headerText,
  step1Title,
  step1HeaderTitle,
  step1Body,
  step2Title,
  step2HeaderTitle,
  step3Title,
  step3HeaderTitle,
}) => {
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
              {step1Title}
            </Text>
            <View style={{paddingTop: 4}}>
              <Text
                style={{
                  color: "#253837",
                  fontFamily: "gilroy-bold",
                  fontSize: 18,
                  fontWeight: "700",
                  lineHeight: 21.6,
                }}
              >
                {step1HeaderTitle}
              </Text>
            </View>
            <View>
              <Text style={{
                color: "#253837",
                fontFamily: "gilroy-medium",
                fontSize: 14,
                fontWeight: "500",
                lineHeight: 16.8,
              }}>
                {step1Body}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ paddingTop: 14 }}>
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
              {step2Title}
            </Text>
            <View style={{paddingTop: 4}}>
              <Text
                style={{
                  color: "#253837",
                  fontFamily: "gilroy-bold",
                  fontSize: 18,
                  fontWeight: "700",
                  lineHeight: 21.6,
                }}
              >
                {step2HeaderTitle}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ paddingTop: 14 }}>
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
              {step3Title}
            </Text>
            <View style={{paddingTop: 4}}>
              <Text
                style={{
                  color: "#253837",
                  fontFamily: "gilroy-bold",
                  fontSize: 18,
                  fontWeight: "700",
                  lineHeight: 21.6,
                }}
              >
                {step3HeaderTitle}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EWasteSteps;
