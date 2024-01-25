import { StoryObj } from "@storybook/react-native";
import ImageUpload from "../../../screens/EWaste/components/ImageUpload";

export default {
  title: "EWaste/Screens",
};

export const ImageUploadInitalStory: StoryObj<typeof ImageUpload> = {
  name: "Image Upload Inital",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      onFileUploadPress={() => {}}
      buttonText="Verify and complete"
      titleText="Upload your selfie at a collection site"
      descriptionText="We're going to use your photo to verify that you've dropped off e-waste. Your photo won't be shared."
      imageSource={undefined}
      OnCTAPress={() => {}}
    />
  ),
};

export const ImageUploadStory: StoryObj<typeof ImageUpload> = {
  name: "Image Upload Uploaded",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      onFileUploadPress={() => {}}
      buttonText="Upload Photo"
      titleText="Upload your selfie at a collection site"
      descriptionText="We're going to use your photo to verify that you've dropped off e-waste. Your photo won't be shared."
      imageSource={require("../../../assets/images/testUpload.png")}
      OnCTAPress={() => {}}
    />
  ),
};
