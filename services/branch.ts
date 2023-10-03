import Constants from "expo-constants";

class BranchService {
    async getInviteUrl(loggedInUserId: string): Promise<string> {
        const Response = await fetch(`https://api2.branch.io/v1/url`, {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            method: "POST",
            body: JSON.stringify({
              branch_key:
                Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ??
                Constants?.manifest?.extra?.branchApiKey,
              channel: "compost-MVP",
              feature: "in-app-referral",
              campaign: "compost-MVP-referral",
              data: {
                link: "dashboard-earth://compost_mvp",
                referringUserID: loggedInUserId,
              },
            }),
          });
        const { url } = await Response.json();

        return url;
    }
}

export const branchService = new BranchService();