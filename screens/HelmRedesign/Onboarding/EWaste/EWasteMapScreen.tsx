import React, { useState } from "react";

import { StackScreenProps } from "@react-navigation/stack";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "react-native-vector-icons/EvilIcons";
import WebView from "react-native-webview";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { EWasteNavigatorParamList } from "navigation/HelmRedesign/types";
import { analyticsService } from "services/analytics";
import { LoggedInUserId } from "services/state";

type Props = StackScreenProps<EWasteNavigatorParamList, "EWasteMapScreen">;

export function EWasteMapScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const webViewRef = React.useRef<WebView | null>(null);

  const handleBackNavigation = () => {
    analyticsService.track({
      event: "clicked_x_map_ewaste",
      userId: loggedInUserId,
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeViewArea} edges={[]}>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleBackNavigation}
          accessibilityLabel={"Back to Dashboard.Earth"}
        >
          <Icon name={"close"} size={25} />
        </TouchableOpacity>
      </View>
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
          ref={webViewRef}
          source={{
            uri: "https://www.google.com/maps/@34.080163,-118.4944421,10z/data=!4m3!11m2!2sIQYEg4XSSQqd6KOT3m4PQg!3e3?entry=ttu",
          }}
          mediaPlaybackRequiresUserAction={true}
          allowsInlineMediaPlayback={true}
          allowsFullscreenVideo={true}
          domStorageEnabled={true}
          allowFileAccess={false}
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
  },
  container: {
    height: "100%",
  },
  button: {
    marginLeft: "4%",
    width: 44,
    height: 44,
    marginTop: 5,
    alignItems: "center",
    justifyContent: "center",
  },
});
