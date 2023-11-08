import { Platform } from "react-native";
import Share from "react-native-share";

class SharingService {
  async share(url: string, title: string, message: string) {
    let options = Platform.OS == 'ios' ? {
      title: title,
      url: url,
    } : {
      title: title,
      message: message,
      url: url,
    };

    return Share.open(options);
  }
}

export const sharingService = new SharingService();
