import Constants from "expo-constants";
import { Platform, Share } from "react-native";

class SharingService {
  async share(url: string, title: string, message: string) {
    const sharePayload = Platform.select({
      ios: {
        title: title,
        message: message,
        url: url,
      },
      android: {
        title: title,
        message: `${message}\n${url}`,
      },
    });
    if (sharePayload) {
      return Share.share(sharePayload);
    }
  }
}

export const sharingService = new SharingService();
