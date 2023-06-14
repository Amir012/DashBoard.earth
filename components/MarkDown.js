import { StyleSheet, View } from "react-native";
import React from "react";
import Colors from "constants/Colors";
import Markdown from "react-native-markdown-display";
import Typography from "constants/Typography";

const MarkDown = ({ description, onLinkPress }) => {
  return (
    <Markdown onLinkPress={onLinkPress} style={styles.container}>
      {description}
    </Markdown>
  );
};

export default MarkDown;

const styles = StyleSheet.create({
  container: {
    body: {color: Colors.primaryGround900, fontSize: 15, marginTop: 0 },
    heading1: {
      ...Typography.markDownH1,
      marginBottom: 15,
      color: Colors.primaryGround900,
    },
    heading2: {
      ...Typography.markDownH2,
      marginBottom: 15,
      color: Colors.primaryGround900,
    },
    heading3: {
      ...Typography.markDownH3,
      marginBottom: 15,
      letterSpacing: 1,
      color: Colors.boldBlue,
    },
    hr: {
      borderBottomColor: Colors.primaryGround900,
      borderBottomWidth: 2,
      marginTop: 15,
    },
    blockquote: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      backgroundColor: Colors.warmNaturalType,
      marginLeft: 0,
      marginBottom: 20,
      borderRadius: 10,
      borderWidth: 3,
      borderColor: Colors.newGroundGreen,
    },
    link: { marginTop: 10, color: Colors.newGroundGreen },
  },
});
