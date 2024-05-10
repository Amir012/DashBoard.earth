import React from "react";

import { useQuery } from "@apollo/client";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { useTheme } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";

import { CURRENT_USER_DATA } from "modules/Auth";
import { RootTabParamList } from "navigation/HelmRedesign/types";
import { ShareButton } from "../components/ShareButton";
import { WebViewBackButton } from "../components/WebViewBackButton";
import { WebViewLoader } from "../components/WebViewLoader";

type Props = BottomTabScreenProps<RootTabParamList, "Partners">;

const URL = "https://www.dashboard.earth/partners-2";

export function PartnersScreenTab({ navigation }: Props) {
  const theme = useTheme();
  const webViewRef = React.useRef<WebView>(null);
  const [url, setUrl] = React.useState(URL);
  const [hasGoBack, setHasGoBack] = React.useState(false);

  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <ShareButton
          url={url}
          title={`Join ${userData?.getCurrentUser?.displayName} on Dashboard. Earth!`}
          message="I'm using Dashboard. Earth to earn rewards for composting. Together, our impact adds up! Will you join me?"
        />
      ),
      headerLeft: () => (
        <WebViewBackButton
          webViewRef={webViewRef}
          show={hasGoBack}
          setHasGoBack={setHasGoBack}
        />
      ),
    });
  }, [hasGoBack, url]);

  return (
    <SafeAreaView style={styles.safeViewArea} edges={[]}>
      <View style={styles.container}>
        <WebView
          style={[styles.webView, { backgroundColor: theme.colors.background }]}
          ref={webViewRef}
          source={{
            uri: URL,
          }}
          mediaPlaybackRequiresUserAction={true}
          allowsInlineMediaPlayback={true}
          allowsFullscreenVideo={true}
          domStorageEnabled={true}
          allowFileAccess={false}
          renderLoading={() => <WebViewLoader />}
          startInLoadingState={true}
          onNavigationStateChange={(navState) => {
            setUrl(navState?.url);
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
