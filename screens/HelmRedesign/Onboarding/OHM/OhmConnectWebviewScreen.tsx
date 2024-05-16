import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import WebView from "react-native-webview";
import ArrowRight from "../../../../assets/svg/ArrowRight.svg";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

interface Props {
  navigation?:any;
  Heading?:string
}

const OhmConnectWebviewScreen: React.FC<Props> = ({ navigation,Heading }) => {
  const onBackPress = () => {
    navigation.goBack();
  };

  return (
    <>
      <View style={styles.headerView}>
        <TouchableOpacity
          style={{
            marginHorizontal: 14,
            alignSelf: "flex-start",
            justifyContent: "center",
            flexDirection: "row",
            alignItems: "center",
          }}
          onPress={onBackPress}
        >
          <ArrowRight />
          <View style={{ paddingLeft: 8 }}>
            <Text style={styles.HeadingText}>
              {Heading}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <WebView
        source={{ uri: "https://www.ohmconnect.com/" }}
        mediaPlaybackRequiresUserAction={true}
        allowsInlineMediaPlayback={true}
        allowsFullscreenVideo={true}
        domStorageEnabled={true}
        allowFileAccess={false}
      />
    </>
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
    backgroundColor: Colors.DeepGreen,
  },
  HeadingText:{ color: "#FFFF",
    ...Typography.gilorymed_14_line16
   }
});

export default OhmConnectWebviewScreen;
