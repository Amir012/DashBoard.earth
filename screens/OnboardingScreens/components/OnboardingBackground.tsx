import React from "react";
import { View, Image, ImageBackground } from "react-native";

interface OnboardingBackgroundProps {
  children: React.ReactNode;
}

const OnboardingBackground = ({children}: OnboardingBackgroundProps) => {
  return (
    <View style={{ flex: 1, flexDirection: 'column-reverse' }}>
      <ImageBackground
        source={require("../../../assets/images/OnboardingSkylineBackground.png")}
        style={{ width: '100%', height: undefined, aspectRatio: 0.83 }}
      />
      {children}
    </View>
  );
};

export { OnboardingBackground };
