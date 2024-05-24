import React from "react";

import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import WebView from "react-native-webview";
import { StackScreenProps } from "@react-navigation/stack";

import ArrowRight from "assets/svg/ArrowRight.svg";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = StackScreenProps<OHMNavigatorParamList, "OhmConnectWebviewScreen">;

export function OhmConnectWebviewScreen({
  navigation,
  Heading,
}: Props & { Heading: string }) {
  const onBackPress = () => {
    navigation.goBack();
  };

  return (
    <>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={{
            marginHorizontal: 14,
            alignSelf: "flex-start",
            justifyContent: "center",
            flexDirection: "row",
            alignItems: "center",
          }}
          onPress={onBackPress}
        >
          <ArrowRight />
          <View style={{ paddingLeft: 8 }}>
            <Text style={styles.HeadingText}>{Heading}</Text>
          </View>
        </TouchableOpacity>
      </View>
      <WebView
        source={{ uri: "https://refer.ohm.co/hello999" }}
        mediaPlaybackRequiresUserAction={true}
        allowsInlineMediaPlayback={true}
        allowsFullscreenVideo={true}
        domStorageEnabled={true}
        allowFileAccess={false}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerView: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    backgroundColor: Colors.DeepGreen,
  },
  HeadingText: { color: "#FFFF", ...Typography.gilorymed_14_line16 },
});
