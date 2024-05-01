import React, { useState } from "react";
import { View } from "react-native";
import HelmBottomNavigation from "../../../navigation/HelmRedesign/HelmBottomNavigation";

export default {
  title: "Navigation/Components",
};

export const HelmBottomNav = {
  name: "Helm Bottom Nav",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
      }}
    >
      <HelmBottomNavigation colorScheme="light" />
    </View>
  ),
};
