import React from "react";
import { View } from "react-native";
import Fork from "../../../screens/Tracking/components/Fork";
export default {
  title: "PlantBased/Screens",
};

export const PlantBasedOnBoarding = {
  name: "Onboarding 1",
  render: () => (
    <View style={{ flex: 1 }}>
     <Fork
        PlantStyle={true}
        headerImageSource={require('../../../assets/images/PlantBased1.png')}
        onBackPress={()=>{}}
        titleText={"Let’s get started."}
        bodyText={"Are you vegetarian or vegan? "}
        noButtonText={"Yes"}
        yesButtonText={"No"}
        onYesPress={()=>{}}
        onNoButtonPress={()=>{}}
      />
    </View>
  ),
};
