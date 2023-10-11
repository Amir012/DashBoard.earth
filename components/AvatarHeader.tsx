import Colors from "constants/Colors";
import React from "react";
import { StyleSheet } from "react-native";
import { View, Image, ImageSourcePropType } from "react-native";

const AvatarHeader = ({ image }: { image: ImageSourcePropType }) => {
  return image ? (
    <Image style={styles.image} source={image} />
  ) : (
    <View
      style={styles.placeholder}
    />
  );
};

const styles = StyleSheet.create({
  image: { height: 32, width: 32, borderRadius: 27 },
  placeholder: {
    height: 32,
    width: 32,
    borderRadius: 27,
    backgroundColor: Colors.iconGray,
  },
});

export default AvatarHeader;
