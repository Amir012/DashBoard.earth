import React from "react";

import {
  View,
  TouchableOpacity,
  StyleSheet,
  BackHandler,
  Platform,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import WebView from "react-native-webview";

import Colors from "constants/Colors";

export function WebViewBackButton({
  webViewRef,
  setHasGoBack,
  show,
}: {
  webViewRef: React.RefObject<WebView<{}>>;
  setHasGoBack: React.Dispatch<React.SetStateAction<boolean>>;
  show?: boolean;
}) {
  const onAndroidBackPress = () => {
    if (webViewRef.current) {
      webViewRef.current.goBack();
      return true;
    }
    return false;
  };

  React.useEffect(() => {
    if (Platform.OS === "android") {
      BackHandler.addEventListener("hardwareBackPress", onAndroidBackPress);
      return () => {
        BackHandler.removeEventListener(
          "hardwareBackPress",
          onAndroidBackPress
        );
      };
    }
  }, []);

  return (
    <View>
      {show ? (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setHasGoBack(false);
            webViewRef?.current?.goBack();
          }}
        >
          <AntDesign name="left" size={24} color={Colors.primaryGround900} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {},
});
