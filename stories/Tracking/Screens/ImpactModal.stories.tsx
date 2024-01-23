import React, { useEffect, useState } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { View } from "react-native";
import { StoryObj } from "@storybook/react-native";
import CompostImpactModal from "components/CompostImpactModal";

export default {
  title: "Tracking/Screens",
};

export const ImpactModal: StoryObj<typeof CompostImpactModal> = {
  name: "Impact Modal",
  render: () => {
    const [modalVisible, setModalVisible] = useState(true);

    const handleButtonPress = () => {
      setModalVisible(false);
    };

    return (
   <View style={{flex:1}}>
     <CompostImpactModal
    hide={modalVisible}
    isVisible={modalVisible}
    onButtonPress={handleButtonPress}
    header={"Nice work!"}
    description={"You've earned 20 sprouts in this week's giveaway. Angelenos who recycle their e-waste are protecting human and environmental health by keeping toxic substances out of the landfill."}
    buttonText={"Complete action"}
    streakText={""}
    rewardText={"sprouts"}
    eWasteCompleteion={true}
  />
   </View>
  )},
};