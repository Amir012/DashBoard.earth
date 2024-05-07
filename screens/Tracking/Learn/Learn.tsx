import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";
import WebView from "react-native-webview";
import Colors from "constants/Colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ActivityIndicator } from "react-native-paper";
import Screen from "components/Screen";
import { AntDesign } from '@expo/vector-icons';
import { convertRemToAbsolute } from "native-base/lib/typescript/theme/tools";

interface Props {
  navigation: any;
  route: any;
}

const Learn: React.FC<Props> = ({ navigation, route }) => {
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();
  const decodedUrl =route?.params?.params? decodeURIComponent(route?.params?.params).trim():null;
  let WebViewRef: WebView<{
    ref: unknown;
    source: { uri: string };
    mediaPlaybackRequiresUserAction: true;
    allowsInlineMediaPlayback: true;
    allowsFullscreenVideo: true;
    domStorageEnabled: true;
    allowFileAccess: false;
  }> | null;
  
  const handleBackNavigation=()=>{
    if(route?.params?.screen){
      navigation.navigate("OhmConnectStepsScreen");
    }else{
      if(route?.params?.params){
        navigation.navigate("Reward");
      }
      else{
        navigation.navigate("Explore");
      } 
    }
  }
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
            onPress={handleBackNavigation}
          >
            <AntDesign name="close" size={24} color={Colors.primaryGround900} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    <SafeAreaView
      style={styles.containerScreen}
      edges={["left", "right"]}
    >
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
          source={{ uri: decodedUrl ||"https://www.dashboard.earth/mvp/learn" }}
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
export default Learn;
