import { getStorybookUI } from "@storybook/react-native";
import { ActivityIndicator } from "react-native";

import "./storybook.requires";
import { loadFonts, useFonts } from "../utils/resources";

loadFonts();

const StorybookUIRoot = getStorybookUI({});

const Storybook = () => {
  const loaded = useFonts();

  if (!loaded) {
    return <ActivityIndicator />;
  }

  return <StorybookUIRoot />;
};

export default Storybook;
