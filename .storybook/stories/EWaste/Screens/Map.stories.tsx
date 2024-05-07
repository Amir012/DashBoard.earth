import React from "react";
import { View } from "react-native";
import EWasteMap from "../../../../screens/EWaste/components/EWasteMap";

export default {
  title: "EWaste/Screens",
};

export const MapStory = {
  name: "Map",
  render: () => (
    <View style={{
      flex: 1,
      backgroundColor: "white",
    }}>
      <EWasteMap />
    </View>
  ),
};
