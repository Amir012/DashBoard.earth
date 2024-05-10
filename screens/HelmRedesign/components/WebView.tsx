import React from "react";

import { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import { useTheme } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import NativeWebView from "react-native-webview";

import { ShareButton } from "../components/ShareButton";
import { WebViewBackButton } from "../components/WebViewBackButton";
import { WebViewLoader } from "../components/WebViewLoader";
import { useAppState } from "hooks/useAppState";

type Share = {
  title: string;
  message: string;
};

export function WebView({
  url,
  share,
  setOptions,
}: {
  url: string;
  share?: Share;
  setOptions(options: Partial<BottomTabNavigationOptions>): void;
}) {
  const theme = useTheme();
  const webViewRef = React.useRef<NativeWebView>(null);
  const [currentUrl, setCurrentUrl] = React.useState(url);
  const [hasGoBack, setHasGoBack] = React.useState(false);
  const [navigating, setNavigating] = React.useState(false);

  const onAppStateChange = React.useCallback(async (appState: string) => {
    if (appState === "active") {
      webViewRef?.current?.reload();
    }
  }, []);

  useAppState(onAppStateChange);

  React.useEffect(() => {
    setOptions({
      headerRight: () =>
        share ? (
          <ShareButton
            url={currentUrl}
            title={share.title}
            message={share.message}
          />
        ) : null,
      headerLeft: () => (
        <WebViewBackButton
          webViewRef={webViewRef}
          show={hasGoBack}
          setHasGoBack={setHasGoBack}
        />
      ),
    });
  }, [hasGoBack, currentUrl]);

  return (
    <SafeAreaView style={styles.safeViewArea} edges={[]}>
      <View style={styles.container}>
        {navigating && <WebViewLoader />}
        <NativeWebView
          style={[styles.webView, { backgroundColor: theme.colors.background }]}
          ref={webViewRef}
          source={{
            uri: url,
          }}
          mediaPlaybackRequiresUserAction={true}
          allowsInlineMediaPlayback={true}
          allowsFullscreenVideo={true}
          domStorageEnabled={true}
          allowFileAccess={false}
          onLoadStart={() => setNavigating(true)}
          onLoadEnd={() => setNavigating(false)}
          onNavigationStateChange={(navState) => {
            setCurrentUrl(navState?.url);
            setHasGoBack(navState?.canGoBack);
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeViewArea: {
    width: "100%",
  },
  container: {
    height: "100%",
  },
  webView: {
    height: "100%",
  },
});
