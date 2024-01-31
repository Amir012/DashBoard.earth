import { View, Text } from "react-native";
import React from "react";
import CustomHeader, { Progress } from "../../Compost/Component/HeaderComponent";
import { OnboardingBackground } from "./OnboardingBackground";
import PrimaryButton from "components/PrimaryButton";
import { ScrollView } from "react-native-gesture-handler";
import useScreenHeight from "components/UserscreenHeight";
import DiamondCircleSVG from "../../../assets/svg/DiamondCircle.svg";

import Colors from "constants/Colors";
import { StyleSheet, Platform } from "react-native";

interface Props {
  titleText: string;
  firstItemText: string;
  secondItemText: string;
  thirdItemText: string;
  getStartedButtonText: string;
  onBackPress: () => void;
  onGetStartedPress: () => void;
}

const OnboardingFifth: React.FC<Props> = ({
  titleText,
  firstItemText,
  secondItemText,
  thirdItemText,
  getStartedButtonText,
  onBackPress,
  onGetStartedPress,
}) => {
  const isScreenHeightLessThan700 = useScreenHeight();

  return (
    <View style={styles.container}>
      <CustomHeader
        onBackPress={onBackPress}
        headerStyle={
          isScreenHeightLessThan700 ? styles.smallDeviceHeader : null
        }
        headerProgress={Progress.fourthStep}
      />
      <ScrollView
        style={styles.content}
        bounces={false}
      >
        <View
          style={styles.title}
        >
          <Text
            style={styles.titleText}
          >
            {titleText}
          </Text>
        </View>
        <View
          style={styles.item}
        >
          <View style={styles.itemIcon}>
            <DiamondCircleSVG />
          </View>
          <View style={styles.description}>
            <Text
              style={styles.descriptionText}
            >
              {firstItemText}
            </Text>
          </View>
        </View>
        <View
          style={styles.item}
        >
          <View style={styles.itemIcon}>
            <DiamondCircleSVG />
          </View>
          <View style={styles.description}>
            <Text
              style={styles.descriptionText}
            >
              {secondItemText}
            </Text>
          </View>
        </View>
        <View
          style={styles.item}
        >
          <View style={styles.itemIcon}>
            <DiamondCircleSVG />
          </View>
          <View style={styles.description}>
            <Text
              style={styles.descriptionText}
            >
              {thirdItemText}
            </Text>
          </View>
        </View>
        <View style={styles.action}>
          <PrimaryButton
            onPress={onGetStartedPress}
            titleText={getStartedButtonText}
          />
        </View>
      </ScrollView>
      <OnboardingBackground />
    </View>
  );
};

const styles = StyleSheet.create({
  action: {
    paddingTop: 39,
  },
  descriptionText: {
    color: "#253837",
    fontFamily: "gilroy-medium",
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 21,
  },
  description: {
    paddingLeft: 16,
    width: 260,
  },
  itemIcon: {
    padding: 12,
  },
  item: {
    paddingTop: 39,
    flexDirection: "row",
    alignItems: "center",
  },
  titleText: {
    color: "#253837",
    fontFamily: "gilroy-semibold",
    fontSize: 24,
    fontWeight: "600",
    lineHeight: 28.8,
  },
  title: {
    paddingTop: 70,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flexGrow: 1,
    zIndex: 1,
    paddingHorizontal: 24,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  smallDeviceHeader: {
    paddingTop: Platform.OS === "ios" ? "10%" : "10%",
    width: "100%",
    paddingHorizontal: 16,
    flexDirection: "row",
    backgroundColor: "transparent",
  },
});

export { OnboardingFifth };
