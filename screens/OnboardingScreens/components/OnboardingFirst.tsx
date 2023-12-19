import React from "react";
import { Text, View } from "react-native";
import { OnboardingBackground } from "./OnboardingBackground";
import { PrimaryButton } from "./PrimaryButton";
import { LinkPrimaryButton } from "./LinkPrimaryButton";

interface Props {
  onGetStarted: () => void;
  onLogin: () => void;
}

const OnboardingFirst = ({ onGetStarted, onLogin }: Props) => {
  return (
    <OnboardingBackground>
      <View>
        <Text>Welcome</Text>
      </View>
      <View>
        <Text>
          We’re on a mission to get you paid to adapt to climate change.
        </Text>
      </View>
      <PrimaryButton onPress={onGetStarted} title={"Get Started"} />
      <LinkPrimaryButton onPress={onLogin} text={"Log in"} />
    </OnboardingBackground>
  );
};

export { OnboardingFirst };
