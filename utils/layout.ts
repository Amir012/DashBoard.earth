import { Dimensions } from "react-native";

export const getCurrentDimensions = () => {
  const { width, height } = Dimensions.get("window");

  return {
    width,
    height,
    orientation: width > height ? "landscape" : "portrait",
    size: height <= 667 ? "small" : height <= 812 ? "standard" : "large",
    get isSmallScreen() {
      return this.size === "small";
    },
  };
};
