import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "navigation/types";
import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import WebView from "react-native-webview";
import ArrowRight from "../../assets/svg/ArrowRight.svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

interface Props {
  navigation: StackNavigationProp<RootStackParamList, "WebView">;
  route: RouteProp<RootStackParamList, "WebView">;
}

const OhmConnectWebviewScreen: React.FC<Props> = ({ route, navigation }) => {
  const language=useRecoilValue(LanguageData);
  const url = route?.params?.url;

  const onBackPress = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={{
            marginHorizontal: 26,
            alignSelf: "flex-start",
            justifyContent: "center",
            flexDirection: "row",
            alignItems: "center",
          }}
          onPress={onBackPress}
        >
          <ArrowRight />
          <View style={{ paddingLeft: 8 }}>
            <Text style={{ color: "#FFFF" }}>{LanguageTranslation("WEBVIEW_RETURN_TO_DBE",language)}</Text>
          </View>
        </TouchableOpacity>
      </View>
      <WebView
        source={{ uri: url }}
        mediaPlaybackRequiresUserAction={true}
        allowsInlineMediaPlayback={true}
        allowsFullscreenVideo={true}
        domStorageEnabled={true}
        allowFileAccess={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerView: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    backgroundColor: "#029485",
  },
});

export default OhmConnectWebviewScreen;
