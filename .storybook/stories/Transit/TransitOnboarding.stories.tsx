import React from "react";
import Colors from "../../../constants/Colors";
import YesPlantBased from "../../../screens/OhmConnected/components/OhmOnboarding1";
import { ScrollView } from "react-native";
export default {
  title: "Transit/Screens",
};

export const TransitOnBoarding = {
  name: "Onboarding 1",
  render: () => (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.white }}>
      <YesPlantBased
        // imageSource={require('../../../assets/images/PlantBased2.png')}
        titleText={"Here’s how it works"}
        bodyText={"Every time you walk, bike, or take public transit, you're helping reduce toxic emissions in the LA air we breathe. \n\nEarn 3 sprouts each day you log."}
        continueText={"Continue"}
        onBackPress={()=>{}}
        onNextPress={()=>{}}
      />
    </ScrollView>
  ),
};