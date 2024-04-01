import React, { useState } from "react";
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
import ShareIcon from "../../assets/svg/ShareIcon.svg"
interface Props {
  navigation: any;
  route: any;
}

const PartnerWebView: React.FC<Props> = ({ navigation, route }) => {
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();
  const [NavigationState, setNavigationState] = useState(true);
  let WebViewRef: WebView<{
    ref: unknown;
    source: { uri: string };
    mediaPlaybackRequiresUserAction: true;
    allowsInlineMediaPlayback: true;
    allowsFullscreenVideo: true;
    domStorageEnabled: true;
    allowFileAccess: false;
  }> | null;
  console.log(loading)
  const handleBackNavigation = () => {
    if (route?.params?.screen) {
      navigation.navigate("OhmConnectStepsScreen");
    } else {
      if (route?.params?.params) {
        navigation.navigate("Reward");
      } else {
        navigation.goBack();
      }
    }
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
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                if (NavigationState === true) {
                  handleBackNavigation();
                } else {
                  setNavigationState(false);
                  WebViewRef?.goBack();
                }
              }}
            >
              <AntDesign
                name="left"
                size={24}
                color={Colors.primaryGround900}
              />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button,{marginRight:22}]}>
            <ShareIcon/>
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
            ref={(WEBVIEW_REF) => {WebViewRef = WEBVIEW_REF;}}
            source={{
              uri: "https://www.dashboard.earth/partners-2",
            }}
            pagingEnabled
            mediaPlaybackRequiresUserAction={true}
            allowsInlineMediaPlayback={true}
            allowsFullscreenVideo={true}
            domStorageEnabled={true}
            allowFileAccess={false}
            onNavigationStateChange={(navState) => {
              console.log(navState)
              setLoading(navState?.loading)
              if (navState?.canGoBack === false) {
                setNavigationState(true);
              }
              else if(navState?.canGoForward===true||navState?.canGoBack===true){
                setNavigationState(false);
              }
            }}
          />
        </View>
      </SafeAreaView>
    </Screen>
  );
};
export default PartnerWebView;
