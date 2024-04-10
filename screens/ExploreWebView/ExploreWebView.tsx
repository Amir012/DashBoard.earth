import React, { useCallback, useState } from "react";
import { View, TouchableOpacity } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import WebView from "react-native-webview";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";
import Screen from "components/Screen";
import { AntDesign } from "@expo/vector-icons";
import { styles } from "./styles";
import ShareIcon from "../../assets/svg/ShareIcon.svg";
import { sharingService } from "services/sharing";
import { useQuery } from "@apollo/client";
import { CURRENT_USER_DATA } from "modules/Auth";
import { useAppState } from "hooks/useAppState";

interface Props {
  navigation: any;
  route: any;
}

const ExploreWebView: React.FC<Props> = ({ navigation, route }) => {
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();
  const [NavigationState, setNavigationState] = useState(false);
  const [url,setUrl]=useState("");
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  const inviteText =
    "I'm using Dashboard. Earth to earn rewards for composting. Together, our impact adds up! Will you join me?";
  
  const onPress = async () => {
      sharingService.share(
        url?url:"https://www.dashboard.earth/discover",
        `Join ${userData?.getCurrentUser?.displayName} on Dashboard. Earth!}`,
        inviteText,
      );
  }

  const onAppStateChange = useCallback(async (appState: string) => {
    if (appState === "active") {
      WebViewRef?.reload();
    } 
  }, []);

  useAppState(onAppStateChange);
  
  let WebViewRef: WebView<{
    ref: unknown;
    source: { uri: string };
    mediaPlaybackRequiresUserAction: true;
    allowsInlineMediaPlayback: true;
    allowsFullscreenVideo: true;
    domStorageEnabled: true;
    allowFileAccess: false;
  }> | null;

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
            {NavigationState ? (
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  setNavigationState(false);
                  WebViewRef?.goBack();
                }}
              >
                <AntDesign
                  name="left"
                  size={24}
                  color={Colors.primaryGround900}
                />
              </TouchableOpacity>
            ) : (
              <View></View>
            )}
            <TouchableOpacity style={[styles.button, { marginRight: 22 }]} onPress={onPress}>
              <ShareIcon />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <SafeAreaView style={styles.containerScreen} edges={["left", "right"]}>
        <View style={styles.container}>
          {loading && (
            <ActivityIndicator
              style={{
                flex: 1,
                height: "100%",
                alignSelf: "center",
                position: "absolute",
                zIndex: 1,
              }}
              color={Colors.learnBlack}
            />
          )}
          <WebView
            onLoad={() => setLoading(false)}
            ref={(WEBVIEW_REF) => {
              WebViewRef = WEBVIEW_REF;
            }}
            source={{
              uri: "https://www.dashboard.earth/discover",
            }}
            mediaPlaybackRequiresUserAction={true}
            allowsInlineMediaPlayback={true}
            allowsFullscreenVideo={true}
            domStorageEnabled={true}
            allowFileAccess={false}
            onNavigationStateChange={(navState) => {
              setUrl(navState?.url)
              if (navState?.canGoBack === false) {
                setNavigationState(false);
              } else if (
                navState?.canGoForward === true ||
                navState?.canGoBack === true
              ) {
                setNavigationState(true);
              }
            }}
          />
        </View>
      </SafeAreaView>
    </Screen>
  );
};
export default ExploreWebView;
