import React from "react";
import { View, ImageBackground } from "react-native";

const OnboardingBackground = () => {
  return (
    <View style={{ flex: 1,position:'absolute',bottom:0}}>
      <ImageBackground
        source={require("../../../assets/images/OnboardingSkylineBackground.png")}
        style={{ width: '100%', height: undefined, aspectRatio: 0.83 }}
      />
    </View>
  );
};

export { OnboardingBackground };
