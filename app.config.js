let Config = {
  API_URL: "https://api.stage.dbe.la/graphql",
  enableHiddenFeatures: true,
};

if (process.env.APP_ENV === "production") {
  Config.API_URL = "https://api.dbe.la/graphql";
  Config.enableHiddenFeatures = false;
} else if (process.env.APP_ENV === "staging") {
  Config.API_URL = "https://api.stage.dbe.la/graphql";
  Config.enableHiddenFeatures = true;
}

export default () => ({
  expo: {
    name: "Dashboard.Earth",
    slug: "Dashboard-Earth",
    // owner:"usmanzulfi1997",
    // owner: 'saim30',
    owner: "dashboard",
    sdkVersion: "46.0.0",
    version: "5.2.1",
    orientation: "portrait",
    icon: "./assets/images/icons.png",
    scheme: "dashboard-earth",
    plugins: [
      [
        "customerio-expo-plugin",
          {
            android: {
              googleServicesFile: "./files/google-services.json"
            },
            ios: {
              pushNotification: {
                useRichPush: true,
                env: {
                    siteId: "e8cfabc7aa17cee5d32e",
                    apiKey: "5d40d47bcddf573c336d",
                    region: "US"
                 }
              }
            }
          }
        ],
      [
        "react-native-fbsdk-next",
        {
          appID: "502763768214419",
          clientToken: "6a09f0ce6765a7be2361556c64d5b13e",
          displayName: "Dashboard-Earth",
          scheme: "fb502763768214419",
          advertiserIDCollectionEnabled: false,
          autoLogAppEventsEnabled: false,
          isAutoInitEnabled: true,
          iosUserTrackingPermission:
            "This identifier will be used to deliver personalized ads to you.",
        },
      ],      
      [
        "expo-build-properties",
        {
          "android": {
            "targetSdkVersion": 33,
          }
        }
      ],
      "expo-apple-authentication",
      "@logrocket/react-native",
      [
        "@config-plugins/react-native-branch",
        {
          apiKey: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
          iosAppDomain: "applinks:dashboardearth.app.link",
        },
      ],
      [
        'expo-gradle-ext-vars',
        {
          androidXAnnotation: '1.2.0',
          androidXBrowser: '1.3.0',
        },
      ],
    ],
    androidStatusBar: {
      backgroundColor: "#666666",
      translucent: false,
    },
    userInterfaceStyle: "automatic",
    splash: {
      image: "./assets/images/splash.png",
      resizeMode: "contain",
      backgroundColor: "#fffdf5",
    },
    extra: {
      API_URL: process.env.API_URL ?? "https://api.dbe.la/graphql",
      production: false,
      expoClient:{
        version: "5.2.1",
      },
      zipCodeApiKey:
        "HLtYzSLRcvz7Q3XoZpPwFQvUxzysFiGXJ7Bo3Gmr4jRybNomzZ8UohC81ngIG84Z",
      branchApiKey: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
      eas: {
        // projectId: "c20456ba-e0bf-4d1e-b0b3-c4b07600fa8c"
        // projectId: '2a9746e9-10a8-4076-9a86-71542b091608',
        projectId: "995048cc-ae4b-48ea-b632-13f56cd92cac",
      },
    },
    updates: {
      enabled: true,
      fallbackToCacheTimeout: 0,
      // url: "https://u.expo.dev/c20456ba-e0bf-4d1e-b0b3-c4b07600fa8c"
      // url: 'https://u.expo.dev/2a9746e9-10a8-4076-9a86-71542b091608',
      url: "https://u.expo.dev/995048cc-ae4b-48ea-b632-13f56cd92cac",
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      googleServicesFile: "./GoogleService-Info.plist",
      usesAppleSignIn: true,
      supportsTablet: false,
      bundleIdentifier: "com.dbe.dashboardearth",
      buildNumber: "1",
      infoPlist: {
        FacebookAppID: "502763768214419",
        FacebookClientToken: "6a09f0ce6765a7be2361556c64d5b13e",
        FacebookDisplayName: "Dashboard-Earth",
        CFBundleURLSchemes: ["fb502763768214419"],
        UIBackgroundModes: ["remote-notification"],
        NSCameraUsageDescription:
          "Allow access to your camera so that you can upload a profile picture or submit photos to demonstrate positive actions you have taken in the app.",
        NSPhotoLibraryAddUsageDescription:
          "Allow access to your camera so that you can upload a profile picture or submit photos to demonstrate positive actions you have taken in the app.",
        NSPhotoLibraryUsageDescription:
          "Allow access to your photo library so that you can upload a profile picture or submit photos to demonstrate positive actions you have taken in the app.",
        NSLocationWhenInUseUsageDescription:
          "Dashboard.Earth would like to use your location to show you actions available in your area and to validate actions you take in the app.",
      },
      config: {
        usesNonExemptEncryption: false,
        branch: {
          apiKey: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
        },
      },
      associatedDomains: ["applinks:dashboardearth.app.link"],
    },
    web: {
      favicon: "./assets/images/favicon.png",
    },
    packagerOpts: {
      config: "metro.config.js",
      sourceExts: [
        "expo.ts",
        "expo.tsx",
        "expo.js",
        "expo.jsx",
        "ts",
        "tsx",
        "js",
        "jsx",
        "json",
        "wasm",
        "svg",
      ],
    },
    android: {
      package: "com.dbe.dashboardearth.v2",
      googleServicesFile: "./google-services.json",
      versionCode: 521,
      useNextNotificationsApi: true,
      permissions: [
        "ACCESS_FINE_LOCATION",
        "CAMERA",
        "CAMERA_ROLL",
        "WRITE_EXTERNAL_STORAGE",
        "READ_EXTERNAL_STORAGE",
        "READ_CALENDAR",
        "WRITE_CALENDAR",
      ],
      intentFilters: [
        {
          action: "VIEW",
          data: {
            host: "dashboardearth.app.link",
          },
          category: ["BROWSABLE", "DEFAULT"],
        },
      ],
      config: {
        googleMaps: {
          apiKey: "AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc",
        },
        branch: {
          apiKey: "key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH",
        },
      },
    },
    runtimeVersion: "exposdk:46.0.0",
    // runtimeVersion: {
    //   policy: "sdkVersion"
    // }
  },
});
