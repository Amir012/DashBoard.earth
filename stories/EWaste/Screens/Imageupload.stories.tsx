import { Meta, StoryObj } from "@storybook/react-native";
import ImageUploadScreen from "../../../screens/EWaste/EWasteImageUpload";
import { RecoilRoot } from "recoil";
import { NavigationContainer } from "@react-navigation/native";

export default {
  title: "EWaste/Screens",
};

export const ImageUpload: StoryObj<typeof ImageUploadScreen> = {
  render: () => (
    <NavigationContainer>
      <RecoilRoot>
        <ImageUploadScreen />
      </RecoilRoot>
    </NavigationContainer>
  ),
};
