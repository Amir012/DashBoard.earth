import { Meta, StoryObj } from "@storybook/react-native";
import EWasteSteps from "screens/EWaste/components/EWasteSteps";

const meta: Meta<typeof EWasteSteps> = {
  title: "Screens/EWaste/Steps",
  component: EWasteSteps,
};

export default meta;
type Story = StoryObj<typeof EWasteSteps>;

export const Steps: Story = {
  render: () => (
    <EWasteSteps
      onBackPress={() => {}}
      headerText={"Recycle your e-waste"}
      step1Text={"Step 1"}
    />
  ),
};
