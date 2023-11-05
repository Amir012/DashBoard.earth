import Share from "react-native-share";

class SharingService {
  async share(url: string, title: string, message: string) {
    return Share.open({
      title: title,
      message: message,
      url: url,
    });
  }
}

export const sharingService = new SharingService();
