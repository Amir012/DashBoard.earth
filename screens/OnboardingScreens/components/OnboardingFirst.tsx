import React from "react";
import { Text, View } from "react-native";
import { OnboardingBackground } from "./OnboardingBackground";
import { PrimaryButton } from "./PrimaryButton";
import { LinkPrimaryButton } from "./LinkPrimaryButton";

interface Props {
  navigation: any;
  onGetStarted: () => void;
  onLogin: () => void;
}

const OnboardingFirst = ({ navigation, onGetStarted, onLogin }: Props) => {
  return (
    <OnboardingBackground>
      <View>
        <Text>Welcome</Text>
      </View>
      <View>
        We’re on a mission to get you paid to adapt to climate change.
      </View>
      <PrimaryButton onPress={onGetStarted} title={"Get Started"} />
      <LinkPrimaryButton onPress={onLogin} text={"Log in"} />
    </OnboardingBackground>
  );
};

export { OnboardingFirst };
