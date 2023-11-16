import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";
import CompostHeader from "components/CompostHeader";
import MenuIconHeader from "components/MenuIconHeader";
import SproutsHeader from "components/SproutsHeader";
import WebView from "react-native-webview";
import Colors from "constants/Colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ActivityIndicator } from "react-native-paper";
import { analyticsService } from "services/analytics";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";

interface Props {
  navigation: any;
  route: any;
}

const Learn: React.FC<Props> = ({ navigation, route }) => {
  const [loading, setLoading] = useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const handleNavigation = () => {
    navigation.navigate("CompostHomeDrawer");
  };
  let WebViewRef: WebView<{
    ref: unknown;
    source: { uri: string };
    mediaPlaybackRequiresUserAction: true;
    allowsInlineMediaPlayback: true;
    allowsFullscreenVideo: true;
    domStorageEnabled: true;
    allowFileAccess: false;
  }> | null;

  const handleSprouts = () => {
    analyticsService.track({
      event: "clicked_sprouts",
      userId: loggedInUserId,
    });
    navigation.navigate("Reward");
  };
  const handleStreak=()=>{
    analyticsService.track({
      event: "clicked_streaks",
      userId: loggedInUserId,
    });
    navigation.navigate("Reward");
  }
  return (
    <SafeAreaView
      style={styles.containerScreen}
      edges={["top", "left", "right"]}
    >
      <CompostHeader
        containerStyle={{ backgroundColor: Colors.white }}
        leftAction={<MenuIconHeader onPress={() => handleNavigation()} />}
        rightAction={<SproutsHeader onPress={handleSprouts} onPressStreak={handleStreak} />}
      />
      <View style={styles.container}>
        <View style={styles.refreshStyle}>
          <TouchableOpacity onPress={() => WebViewRef && WebViewRef.goBack()}>
            <MaterialCommunityIcons
              style={[styles.padding, { paddingLeft: 25 }]}
              name="arrow-left"
              size={24}
              color={Colors.white}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => WebViewRef && WebViewRef.reload()}>
            <MaterialCommunityIcons
              style={styles.padding}
              name="reload"
              size={24}
              color={Colors.white}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => WebViewRef && WebViewRef.goForward()}>
            <MaterialCommunityIcons
              style={styles.padding}
              name="arrow-right"
              size={24}
              color={Colors.white}
            />
          </TouchableOpacity>
        </View>
        {loading && (
          <ActivityIndicator
            style={{ flex: 1, height: "100%", alignSelf: 'center', position: 'absolute', zIndex: 1 }}
            color={Colors.learnBlack}
          />
        )}
        <WebView
          onLoad={() => setLoading(false)}
          ref={(WEBVIEW_REF) => (WebViewRef = WEBVIEW_REF)}
          source={{ uri: "https://www.dashboard.earth/mvp/learn" }}
          mediaPlaybackRequiresUserAction={true}
          allowsInlineMediaPlayback={true}
          allowsFullscreenVideo={true}
          domStorageEnabled={true}
          allowFileAccess={false}
        />
      </View>
    </SafeAreaView>
  );
};
export default Learn;
