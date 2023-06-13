import { StyleSheet, View } from "react-native";
import React from "react";
import Colors from "constants/Colors";
import Markdown from "react-native-markdown-display";
import Typography from "constants/Typography";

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
      ...Typography.markDownH1,
      marginTop: 10,
      color: Colors.mainlyGreen,
    },
    heading2: {
      ...Typography.markDownH2,
      marginTop: 15,
      fontWeight: "bold",
      color: Colors.mainlyGreen,
    },
    heading3: {
      ...Typography.markDownH3,
      marginTop: 15,
      letterSpacing: 1,
      color: Colors.boldBlue,
    },
    blockquote: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      backgroundColor: Colors.warmNaturalType,
      marginLeft: 0,
      marginBottom: 10,
      borderRadius: 10,
      borderWidth: 3,
      borderColor: Colors.newGroundGreen,
    },
    link: { marginTop: 10, color: Colors.newGroundGreen },
  },
});
