import React from "react";
import { PrimaryButton } from "../../screens/OnboardingScreens/components/PrimaryButton";
import { ComponentMeta, Story } from "@storybook/react-native";
import Colors from "constants/Colors";
import { OnboardingBackground } from "../../screens/OnboardingScreens/components/OnboardingBackground";
import { DashboardLogo } from "../../screens/OnboardingScreens/components/Dashboard-logo";
import { action } from "@storybook/addon-actions";
import { LinkPrimaryButton } from "../../screens/OnboardingScreens/components/LinkPrimaryButton";

export default {
  title: "OnBoardingScreen/Component",
} as ComponentMeta<any>;

const Template1: Story<typeof PrimaryButton> = (args) => {
  const onClick = action("hello");

  return (
    <PrimaryButton
      title={args.title}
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
      onPress={onClick}
    />
  );
};

export const GetStarted_Button = Template1.bind({});

GetStarted_Button.args = {
  title: "Get started",
  // Define default props for Component1
};

const Template3: Story<typeof OnboardingBackground> = (args) => (
  <OnboardingBackground {...args} />
);

export const BackgroundImage = Template3.bind({});
BackgroundImage.args = {
  // Define default props for Component3
};

const Template: Story<typeof DashboardLogo> = (args) => (
  <DashboardLogo {...args} />
);

export const DashboardIcon = Template.bind({});

DashboardIcon.args = {
  LogoStyle: {
    width: 80,
    height: 80,
  },
};

DashboardIcon.argTypes = {
  LogoStyle: {
    width: {
      control: {
        type: "number",
        min: 80,
        max: 500,
        step: 1,
      },
    },
    height: {
      control: {
        type: "number",
        min: 80,
        max: 500,
        step: 1,
      },
    },
  },
};

const Template2: Story<typeof LinkPrimaryButton> = (args) => {
  const onClick = action("login");
  return (
    <LinkPrimaryButton
      text={args.title}
      first_text={args.des}
      onPress={onClick}
    />
  );
};

export const Login = Template2.bind({});

Login.args = {
  title: "Login",
  des: "Already have an account?",
  parameters: {
    backgrounds: {
      values: [
        { name: "red", value: "#f00" },
        { name: "green", value: "#0f0" },
        { name: "blue", value: "#00f" },
      ],
    },
  },
};
