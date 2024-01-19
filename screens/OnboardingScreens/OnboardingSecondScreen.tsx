import React from "react";
import { analyticsService } from "services/analytics";
import { OnboardingSecond } from "./components/OnboardingSecond";

interface Props {
  navigation: any;
}

const OnboardingSecondScreen: React.FC<Props> = ({ navigation }) => {
  const onBackPress = () => {
    navigation.goBack();
  }

  const onNextPress = () => {
    analyticsService.track({
      event: "clicked_next_venn_diagram_screen",
    });
    navigation.navigate("Onboarding3");
  };

  return (
    <OnboardingSecond
      onBackPress={onBackPress}
      onNextPress={onNextPress}
    />
  );
};

export { OnboardingSecondScreen };
