import React from "react";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";
import Typography from "constants/Typography";
import Colors from "constants/Colors";

interface LinkButtonProps {
  text: string;
  onPress: () => void;
  first_text: string;
  button_conatiner?: any;
  textStyle:any;
}

const LinkPrimaryButton = ({
  text,
  onPress,
  first_text,
  button_conatiner,
  textStyle
}: LinkButtonProps) => {
  return (
    <View style={button_conatiner ? button_conatiner : styles.Login}>
      <Text style={textStyle?textStyle:styles.start_text}>{first_text}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text
          style={[
            textStyle?textStyle:styles.start_text,
            { textDecorationLine: "underline", marginLeft: 2 },
          ]}
        >
          {text}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    color: Colors.primaryGround900,
    ...Typography.gilorybold_14_line20,
    textDecorationLine: "underline",
    marginLeft: 2,
    flex: 1,
  },
  Login: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    marginHorizontal: 26,
    marginBottom: 20,
    marginTop: "4%",
    zIndex: 1,
  },
  start_text: {
    color: Colors.primaryGround900,
    ...Typography.gilorybold_14_line20,
    // flex:1,
  },
});

export { LinkPrimaryButton };
