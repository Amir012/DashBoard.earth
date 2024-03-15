import React from "react";
import Colors from "../../../constants/Colors";
import YesPlantBased from "../../../screens/PlantBased/Component/PlantOnboarding1";
import { ScrollView } from "react-native";
export default {
  title: "PlantBased/Screens",
};

export const YesOnBoarding = {
  name: "Onboarding 3",
  render: () => (
    <ScrollView style={{ flex: 1, backgroundColor: Colors.white }}>
      <YesPlantBased
        imageSource={require('../../../assets/images/PlantBased2.png')}
        bodyText={"That’s great! Eating plant-based meals is healthier for the planet and your neighborhood; it prevents pollution and lowers methane emissions in LA.\n\nEarn 2 sprouts every day that you eat all plant-based meals!"}
        continueText={"Continue"}
        onBackPress={()=>{}}
        onNextPress={()=>{}}
      />
    </ScrollView>
  ),
};
