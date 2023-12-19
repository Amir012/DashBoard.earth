import React from "react";
import { PrimaryButton } from "../screens/OnboardingScreens/components/PrimaryButton";
import { ComponentMeta } from "@storybook/react-native";
import { View } from "react-native";

export default {
  title: "Buttons/Primary",
  component: PrimaryButton,
  args: {
    title: "Primary Button",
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
} as ComponentMeta<typeof PrimaryButton>;
