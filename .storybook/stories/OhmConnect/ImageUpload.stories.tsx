import React from "react";
import ImageUpload from "../../../screens/EWaste/components/ImageUpload";

export default {
  title: "OhmConnect/Screens",
};

export const ImageUploadStory = {
  name: "Ohm Image Upload",
  render: () => (
    <ImageUpload
      onBackPress={() => {}}
      buttonText="Verify and complete"
      titleText="Upload your OhmConnect screenshot"
      descriptionText="We'll use to use your photo to verify that you've completed setting up your OhmConnect profile."
      imageSource={require("../../../assets/images/testUpload.png")}
      OnCameraCTA={() => {}}
      OnCTAPress={() => {}}
    />
  ),
};
