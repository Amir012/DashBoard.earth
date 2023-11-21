import { StyleSheet, Text } from "react-native";
import React from "react";
import Colors from "constants/Colors";
import Markdown from "react-native-markdown-display";
import Typography from "constants/Typography";

const MarkDown = ({ description, onLinkPress }) => {
  return (
    <Markdown onLinkPress={onLinkPress} style={styles.container}
    rules={{ 
      strong: (node, children) => {
            return (
              <Text key={node.key} style={styles.container.strong}>
                {
                  children.map(child =>
                    React.cloneElement(child, { style: styles.container.strong })
                  )
                }
              </Text>
            );
          },
      }}>
      {description}
    </Markdown>
  );
};

export default MarkDown;

const styles = StyleSheet.create({
  container: {
    body: {
      ...Typography.giloryMed_16_line22,
      color: Colors.primaryGround900,
      marginTop: 0,
    },
    heading1: {
      ...Typography.markDownH1,
      marginTop: 15,
      color: Colors.primaryGround900,
    },
    heading2: {
      ...Typography.markDownH2,
      marginTop: 15,
      color: Colors.primaryGround900,
    },
    heading3: {
      ...Typography.markDownH3,
      marginTop: 15,
      letterSpacing: 1,
      color: Colors.primaryGround900,
    },
    bullet_list: {
      marginTop: 15,
    },
    paragraph: {
      marginTop: 15,
    },
    strong:{
      ...Typography.giloryBold_20_line26,
      color: Colors.primaryGround900,
      marginBottom: 10,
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
