import Colors from "constants/Colors";
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Typography from "constants/Typography";
import { Platform } from "react-native";
interface Props {
  title?: String;
  description?: String;
  des_style?: any;
  container_style?: any;
  title_style?: any;
  des_line?: any;
}
const OnboardingHeading = ({
  title,
  description,
  des_style,
  container_style,
  title_style,
  des_line,
}: Props) => {
  return (
    <View style={container_style ? container_style : styles.text_Container}>
      {title && (
        <Text
          style={title_style ? title_style : styles.Welcome_heading}
          numberOfLines={2}
        >
          {title}
        </Text>
      )}
      {description && (
        <Text
          style={des_style ? des_style : styles.Description}
          numberOfLines={des_line ? des_line : 4}
        >
          {description}
        </Text>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  text_Container: {
    marginTop: Platform.OS === "ios" ? "20%" : "20%",
    paddingHorizontal: 37,
    zIndex: 1,
  },
  Welcome_heading: {
    ...Typography.giloryBold_55_line60,
    letterSpacing: 0.25,
    color: Colors.primaryGround900,
  },
  Description: {
    ...Typography.gilroy_semibold_32_384,
    color: Colors.primaryGround900,
    paddingVertical: "8%",
  },
});

export default OnboardingHeading;
