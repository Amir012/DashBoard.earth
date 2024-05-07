import React from "react";
import { PrimaryButton } from "../../../screens/OnboardingScreens/components/PrimaryButton";
import Colors from "../../../constants/Colors";
import { OnboardingBackground } from "../../../screens/OnboardingScreens/components/OnboardingBackground";
import { DashboardLogo } from "../../../screens/OnboardingScreens/components/Dashboard-logo";
import { LinkPrimaryButton } from "../../../screens/OnboardingScreens/components/LinkPrimaryButton";
import CustomHeader, {
  Progress,
} from "../../../screens/Tracking/components/HeaderComponent";
import { View } from "react-native";

export default {
  title: "Onboarding/Components",
};

export const PrimaryButtonStory = {
  name: "Primary Button",
  render: () => (
    <PrimaryButton
      title={"Title"}
      buttonStyle={{
        backgroundColor: Colors.compost_green,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        width: 335,
        height: 60,
        paddingVertical: 15,
        borderRadius: 40,
      }}
      onPress={() => {}}
    />
  ),
};

export const OnboardingBackgroundStory =
  {
    name: "Onboarding Background",
    render: () => <OnboardingBackground />,
  };

export const DashboardLogoStory = {
  name: "Dashboard Logo",
  render: () => (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <DashboardLogo LogoStyle={{ width: 100, height: 100 }} />
    </View>
  ),
};

export const LinkPrimaryButtonStory = {
  name: "Link Primary Button",
  render: () => (
    <LinkPrimaryButton
      first_text="Link Text"
      onPress={() => {}}
      text="Link Text"
    />
  ),
};

export const CustomHeaderStory = {
  name: "Header",
  render: () => (
    <CustomHeader onBackPress={() => {}} headerProgress={Progress.thirdStep} />
  ),
};
