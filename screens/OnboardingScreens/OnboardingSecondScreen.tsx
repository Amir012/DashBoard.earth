import React from "react";
import { analyticsService } from "services/analytics";
import { OnboardingSecond } from "./components/OnboardingSecond";
import Colors from "constants/Colors";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  navigation: any;
}

const OnboardingSecondScreen: React.FC<Props> = ({ navigation }) => {
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    analyticsService.track({
      event: "clicked_next_venn_diagram_screen",
    });
    navigation.navigate("Onboarding3");
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <OnboardingSecond onBackPress={onBackPress} onNextPress={onNextPress} />
    </SafeAreaView>
  );
};

export { OnboardingSecondScreen };
