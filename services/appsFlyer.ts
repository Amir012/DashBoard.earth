import appsFlyer from "react-native-appsflyer";

class AppsFlyerService {
  async getInviteUrl(loggedInUserId: string): Promise<string> {
    return new Promise((resolve, reject) => {
      appsFlyer.generateInviteLink(
        {
          channel: "compost-MVP",
          campaign: "in-app-referral",
          customerID: loggedInUserId,
          userParams: {
            link: "dashboard-earth://compost_mvp",
            referringUserID: loggedInUserId,
          },
        },
        (link: any) => {
          resolve(link);
        },
        (err) => {
          reject(err);
        }
      );
    });
  }
}

export const appsFlyerService = new AppsFlyerService();
