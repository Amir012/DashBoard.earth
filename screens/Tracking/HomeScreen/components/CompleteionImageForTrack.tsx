import React from "react";
import { View, Image, Text, StyleSheet, ImageBackground } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
interface props {
  completionHeading?: String;
  completionText?: String;
  EWasteComplete?: any;
}
const CircleImageView = ({
  completionHeading,
  completionText,
  EWasteComplete,
}: props) => {
  return (
    <View style={{ paddingHorizontal: 14, flex: 1, marginTop: 5 }}>
      <ImageBackground
        style={styles.circleImage}
        source={require("../../../../assets/images/CompostCompletion.png")}
        resizeMode="contain"
      >
        <View style={styles.CompleteionContainer}>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={styles.completionHeading} numberOfLines={1}>
              {completionHeading}
            </Text>
            <Text style={styles.completionText} numberOfLines={2}>
              {completionText}
            </Text>
          </View>
          <View style={styles.ImageView}>
            <Image
              style={{ height: 26, width: 26 }}
              source={require("../../../../assets/images/CompleteIcon.png")}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  circleImage: { width: "100%", height: 68, flex: 1 },
  completionHeading: {
    ...Typography.gilroyBold_10_line14,
    color: "#25383770",
  },
  completionText: {
    ...Typography.gilroy_medium_9_12,
    color: "#25383770",
  },
  CompleteionContainer: {
    flex: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
  },
  ImageView: { flex: 1, justifyContent: "center", alignItems: "flex-end" },
});

export default CircleImageView;
