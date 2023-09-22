import { Linking } from "react-native";
import InAppBrowser from "react-native-inappbrowser-reborn";

const openUrlWithBrowser = async (url: string) => {
    if (await InAppBrowser.isAvailable()) {
      await InAppBrowser.open(url);
    } else {
      Linking.openURL(url);
    }
}

export { openUrlWithBrowser };