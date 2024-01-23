import { Meta, StoryObj } from "@storybook/react-native";
import EWasteSteps from "screens/EWaste/components/EWasteSteps";

export default {
  title: "EWaste/Screens",
};

export const Steps: StoryObj<typeof EWasteSteps> = {
  name: "Steps",
  render: () => (
    <EWasteSteps
      onBackPress={() => {}}
      headerText={"Recycle your e-waste"}
      step1Title={"Step 1"}
      step1HeaderTitle={"Find your nearest drop-off location"}
      step1Body={
        "Most sites accept most e-waste, including laptops, cell phones, cables, TVs, monitors, and batteries. Clear any data from your device(s) before dropping them off! For more details click here. "
      }
      step2Title={"Step 2"}
      step2HeaderTitle={"Take a selfie when you drop off\nyour e-waste"}
      step3Title={"Step 3"}
      step3HeaderTitle={"Upload your photo to earn rewards"}
      buttonText={"Upload Photo"}
      ButtonOnpress={()=>{}}
    />
  ),
};
