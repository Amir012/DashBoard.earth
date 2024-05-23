import React from "react";
import { View, StyleSheet } from "react-native";
import Colors from "constants/Colors";
import WebViewComponent from "components/WebViewComponent";

interface Props {
  route?: any;
}

const WebViewEWaste = ({ route }: Props) => {
  return (
    <View style={styles.container}>
      <WebViewComponent route={route} url={route?.params?.url} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.fff_white,
  },
});

export default WebViewEWaste;
