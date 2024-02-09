import { StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import EWasteMap from "screens/EWaste/components/EWasteMap";

export default {
  title: "EWaste/Screens",
};

export const MapStory: StoryObj<typeof EWasteMap> = {
  name: "Map",
  render: () => (
    <View style={{
      flex: 1,
      backgroundColor: "white",
    }}>
      <EWasteMap onBackPress={() => {}} />
    </View>
  ),
};
