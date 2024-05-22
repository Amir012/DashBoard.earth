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
      <AvatarLevelComp
        name="Cabby"
        streak={3}
        progress={0.5}
        socialProof={{
          detail: "ate a plant based meal!",
          profilePictureUrl:
            "https://avatars.githubusercontent.com/u/19864447?v=4",
          userName: "Cabby",
        }}
        trackOnPress={() => {}}
      />
    </View>
  ),
};
