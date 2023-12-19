import React from "react";
import { View } from "react-native";
import { LinkPrimaryButton } from "../screens/OnboardingScreens/components/LinkPrimaryButton";
import { ComponentMeta } from "@storybook/react-native";

export default {
  title: "Buttons/LinkPrimary",
  component: LinkPrimaryButton,
  args: {
    text: "Primary Link",
  },
  // decorators: [
  //   (Story: any) => (
  //     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
  //       <View style={{ width: 250 }}>
  //         <Story />
  //       </View>
  //     </View>
  //   ),
  // ],
} as ComponentMeta<typeof LinkPrimaryButton>;
