import React from "react";
import Colors from "../../../constants/Colors";
import OhmActionSection from "../../../screens/OhmConnected/components/OhmActionSection";
import { View } from "react-native";

export default {
  title: "OhmConnect/Components",
};

export const OhmActionSection1Story = {
  name: "Ohm Action Section step 1",
  render: () => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 15}}>
      <OhmActionSection
        stepNameText="Step 1"
        titleText="Sign up for OhmConnect"
        bodyText="You’ll enter your zip code, link your SCE or SDG&E account to OhmConnect, and answer a few questions about your energy usage."
        actionText={"Sign up for OhmConnect →"}
        onActionPress={() => {}}
       />
    </View>
  ),
};

export const OhmActionSection2Story = {
  name: "Ohm Action Section step 2",
  render: () => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 15}}>
      <OhmActionSection
        stepNameText="Step 2"
        titleText="Take a screenshot"
        bodyText="Once you’ve made your account, grab a screenshot of your OhmConnect home page to show us you’ve signed up."
        onActionPress={() => {}}
        image={require("../../../assets/images/ohmPhone.png")}
       />
    </View>
  ),
};

export const OhmActionSection3Story = {
  name: "Ohm Action Section step 3",
  render: () => (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 15}}>
      <OhmActionSection
        stepNameText="Step 3"
        titleText="Return to this page, upload your screenshot, and earn 20 sprouts!"
        actionText={"Upload screenshot →"}
        onActionPress={() => {}}
       />
    </View>
  ),
};

