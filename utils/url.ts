import { Linking } from "react-native";
import InAppBrowser from "react-native-inappbrowser-reborn";

export const branchAPIUrl = 'https://api2.branch.io/v1/url';

const openUrlWithBrowser = async (url: string) => {
    if (await InAppBrowser.isAvailable()) {
      await InAppBrowser.open(url);
    } else {
      Linking.openURL(url);
    }
}

export { openUrlWithBrowser };