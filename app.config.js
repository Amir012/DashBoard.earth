// let Config = {
//   enableHiddenFeatures: true,
// };

// if (process.env.APP_ENV === "production") {
//   Config.enableHiddenFeatures = false;
// } else if (process.env.APP_ENV === "staging") {
//   Config.enableHiddenFeatures = true;
// }

export default () => ({
  expo: {
    slug: "Dashboard-Earth",
    // owner:"usmanzulfi1997",
    // owner: 'saim30',
    owner: "dashboard",
    sdkVersion: "50.0.7",
    orientation: "portrait",
    scheme: "dashboard-earth",
    androidStatusBar: {
      backgroundColor: "#666666",
      translucent: false,
    },
    splash: {
      image: "./assets/images/splash.png",
      resizeMode: "contain",
      backgroundColor: "#fffdf5",
    },
    extra: {
      production: false,
      expoClient: {
        version: "5.3.7",
      },
      zipCodeApiKey:
        "HLtYzSLRcvz7Q3XoZpPwFQvUxzysFiGXJ7Bo3Gmr4jRybNomzZ8UohC81ngIG84Z",
      branchApiKey: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
      eas: {
        // projectId: "c20456ba-e0bf-4d1e-b0b3-c4b07600fa8c"
        // projectId: '2a9746e9-10a8-4076-9a86-71542b091608',
        projectId: "995048cc-ae4b-48ea-b632-13f56cd92cac",
      },
      storybookEnabled: process.env.STORYBOOK_ENABLED,
    },
    updates: {
      enabled: true,
      fallbackToCacheTimeout: 0,
      // url: "https://u.expo.dev/c20456ba-e0bf-4d1e-b0b3-c4b07600fa8c"
      // url: 'https://u.expo.dev/2a9746e9-10a8-4076-9a86-71542b091608',
      url: "https://u.expo.dev/995048cc-ae4b-48ea-b632-13f56cd92cac",
    },
    ios: {
      googleServicesFile: "./GoogleService-Info.plist",
      usesAppleSignIn: true,
      associatedDomains: [
        "applinks:dashboardearth.app.link",
        "applinks:dashboardearth.onelink.me",
      ],
    },
    android: {
      config: {
        googleMaps: {
          apiKey: "AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc",
        },
        branch: {
          apiKey: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
        },
      },
    },
    runtimeVersion: "exposdk:50.0.7",
    // runtimeVersion: {
    //   policy: "sdkVersion"
    // }
  },
});
