import { Platform } from "react-native";
import { BranchEvent } from "react-native-branch";
import Branch from "utils/Branch";

export const callBranchWithoutVariable = async (stringName) => {
  if (false) {
    let platform = Platform.OS === "ios" ? "iOS" : "Android";
    let data = {
      method: "POST",
      body: JSON.stringify({
        branch_key: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
        name: stringName,
        user_data: {
          os: platform,
          environment: "FULL_APP",
          android_id: "a12300000000",
        },
      }),
    };
    await fetch("https://api2.branch.io/v2/event/custom", data)
  } else {
    const event = new BranchEvent(stringName)
    await event.logEvent()
  }
};
