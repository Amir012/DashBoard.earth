import React from "react";
import { View } from "react-native";
import { AvatarLevel as AvatarLevelComp } from "../../../screens/HelmRedesign/Home/components/AvatarLevel";

export default {
  title: "Avatar/Components",
};

export const AvatarLevel = {
  name: "Helm Bottom Nav",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 20,
      }}
    >
      <AvatarLevelComp name="Cabby" streak={3} stars={15} progress={0.5} />
    </View>
  ),
};
