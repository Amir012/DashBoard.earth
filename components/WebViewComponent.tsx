import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "../screens/Tracking/Learn/styles";
import WebView from "react-native-webview";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";
import Screen from "components/Screen";
import Icon from "react-native-vector-icons/EvilIcons";
import { analyticsService } from "services/analytics";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";
import { useNavigation } from "@react-navigation/native";

interface WebViewComponentProps {
  route: any;
  url: string; // Accept URL as a prop
}

const WebViewComponent: React.FC<WebViewComponentProps> = ({ route, url }) => {
  const [loading, setLoading] = useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const insets = useSafeAreaInsets();
  const navigation=useNavigation();
  let WebViewRef: WebView<{
    ref: unknown;
    source: { uri: string };
    mediaPlaybackRequiresUserAction: true;
    allowsInlineMediaPlayback: true;
    allowsFullscreenVideo: true;
    domStorageEnabled: true;
    allowFileAccess: false;
  }> | null;

  const handleBackNavigation = () => {
    analyticsService.track({
      event: "clicked_x_map_ewaste",
      userId: loggedInUserId,
    });
    navigation.goBack();
  };

  return (
    <Screen style={styles.container}>
      <View
        style={[
          styles.wrapper,
          {
            marginTop: insets.top,
          },
        ]}
      >
        <View style={styles.container}>
          <View style={styles.buttonsWrapper}>
            <TouchableOpacity style={styles.button} onPress={handleBackNavigation}>
              <Icon name={"close"} size={25} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <SafeAreaView style={styles.containerScreen} edges={["left", "right"]}>
        <View style={styles.container}>
          {loading && (
            <ActivityIndicator
              style={{ flex: 1, height: "100%", alignSelf: "center", position: "absolute", zIndex: 1 }}
              color={Colors.learnBlack}
            />
          )}
          <WebView
            onLoad={() => setLoading(false)}
            ref={(WEBVIEW_REF) => (WebViewRef = WEBVIEW_REF)}
            source={{ uri: url }}
            mediaPlaybackRequiresUserAction={true}
            allowsInlineMediaPlayback={true}
            allowsFullscreenVideo={true}
            domStorageEnabled={true}
            allowFileAccess={false}
          />
        </View>
      </SafeAreaView>
    </Screen>
  );
};

export default WebViewComponent;
