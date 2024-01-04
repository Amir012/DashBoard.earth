import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import Screen from "components/Screen";
import Colors from "constants/Colors";
import { RootStackParamList } from "navigation/types";
import React from "react";
import { SafeAreaView, StyleSheet, TouchableOpacity, View } from "react-native";
import WebView from "react-native-webview";
import BackBold from "assets/svg/BackBold.svg";

interface Props {
  navigation: StackNavigationProp<RootStackParamList, "WebView">;
  route: RouteProp<RootStackParamList, "WebView">;
}

const WebViewScreen: React.FC<Props> = ({ route, navigation }) => {
  const backKey = route?.params?.key;
  const handleBack = () => {
    navigation.goBack();
  };
    const resetNavigation = () => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'OnboardingScreen1' }],
      });
  };

  return (
    <Screen>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={{
            marginHorizontal: 26,
            marginTop: 24,
            alignSelf: "flex-start",
          }}
          onPress={backKey === "LAFlow" ? resetNavigation : handleBack}
        >
          <BackBold width={18} color={Colors.touchResponsiveItems} />
        </TouchableOpacity>
      </View>
      <SafeAreaView style={styles.container}>
        <WebView
          source={route?.params}
          mediaPlaybackRequiresUserAction={true}
          allowsInlineMediaPlayback={true}
          allowsFullscreenVideo={true}
          domStorageEnabled={true}
          allowFileAccess={false}
        />
      </SafeAreaView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerView: {
    width: "100%",
    height: 80,
    backgroundColor: Colors.lightGreen,
    justifyContent: "center",
  },
});

export default WebViewScreen;
