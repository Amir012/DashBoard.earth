import { StyleSheet, View } from "react-native";
import React from "react";
import Colors from "constants/Colors";
import Markdown from "react-native-markdown-display";

const MarkDown = ({ description, onLinkPress }) => {
  return (
    <View>
      <Markdown onLinkPress={onLinkPress} style={styles.container}>{description}</Markdown>
    </View>
  );
};

export default MarkDown;

const styles = StyleSheet.create({
  container: {
    body: { color: "black", fontSize: 15, marginTop: 5 },
    heading1: {
      marginTop: 10,
      fontSize: 24,
      lineHeight: 26,
      color: Colors.mainlyGreen,
      fontFamily: "gilroy-bold",
      fontWeight: "bold",
    },
    heading2: {
      marginTop: 15,
      fontSize: 20,
      lineHeight: 22,
      fontWeight: "bold",
      color: Colors.mainlyGreen,
      fontFamily: "gilroy-bold",
    },
    heading3: {
      marginTop: 15,
      fontSize: 14,
      lineHeight: 17,
      letterSpacing: 1,
      color: Colors.boldBlue,
      fontFamily: "gilroy-bold",
      fontWeight: "bold",
    },
    blockquote: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      backgroundColor: Colors.warmNaturalType,
      marginLeft: 0,
      marginVertical: 10,
      borderRadius: 10,
      borderWidth: 3,
      borderColor: Colors.newGroundGreen,
    },
    link: { marginTop: 10, color: Colors.newGroundGreen },
  },
});
