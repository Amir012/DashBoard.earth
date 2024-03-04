import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
interface props{
    completionHeading?:String;
    completionText?:String;
}
const CircleImageView = ({ completionHeading, completionText }:props) => {
  return (
    <View>
      <Image
        style={styles.circleImage}
        source={require("../../../../assets/images/PostCompostCircle.png")}
      />
      <View style={styles.CompleteionContainer}>
        <Text style={styles.completionHeading} numberOfLines={1}>
          {completionHeading}
        </Text>
        <Text style={styles.completionText} numberOfLines={2}>
          {completionText}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  circleImage: { opacity: 0.5, height: 158, width: 158 },
  completionHeading: {
    ...Typography.gilroyBold_10_line14,
    color: "#25383770",
    textAlign: "center",
  },
  completionText: {
    ...Typography.gilroy_medium_9_12,
    color: "#25383770",
    textAlign: "center",
  },
  CompleteionContainer: {
    width: 130,
    position: "absolute",
    alignSelf: "center",
    top: "40%",
  },
});

export default CircleImageView;
