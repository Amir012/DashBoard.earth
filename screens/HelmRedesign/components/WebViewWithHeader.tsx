import React from "react";

import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NativeWebView from "react-native-webview";

import ArrowRight from "assets/svg/ArrowRight.svg";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { WebViewLoader } from "./WebViewLoader";

export function WebViewWithHeader({
  onBackPress,
  heading,
  uri,
}: {
  onBackPress: () => void;
  heading: string;
  uri: string;
}) {
  const [navigating, setNavigating] = React.useState(false);

  return (
    <SafeAreaView style={styles.safeViewArea} edges={[]}>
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
          accessibilityLabel={heading}
        >
          <ArrowRight />
          <View style={{ paddingLeft: 8 }}>
            <Text style={styles.headingText}>{heading}</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        {navigating && <WebViewLoader />}
        <NativeWebView
          style={[styles.webView]}
          source={{
            uri,
          }}
          mediaPlaybackRequiresUserAction={true}
          allowsInlineMediaPlayback={true}
          allowsFullscreenVideo={true}
          domStorageEnabled={true}
          allowFileAccess={false}
          onLoadStart={() => setNavigating(true)}
          onLoadEnd={() => setNavigating(false)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeViewArea: {
    width: "100%",
  },
  headerView: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    backgroundColor: Colors.DeepGreen,
  },
  headingText: { color: "#FFFF", ...Typography.gilorymed_14_line16 },
  container: {
    height: "100%",
  },
  webView: {
    height: "100%",
    backgroundColor: "white",
  },
});
