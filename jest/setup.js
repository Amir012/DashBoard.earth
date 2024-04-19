jest.mock(
  "react-native/Libraries/Components/ScrollView/AndroidHorizontalScrollContentViewNativeComponent"
);

jest.mock(
  "react-native/Libraries/Components/Switch/AndroidSwitchNativeComponent",
  () => {}
);

jest.mock(
  "react-native/Libraries/Components/Switch/SwitchNativeComponent",
  () => {}
);

jest.mock("react-native-branch", () => {});
jest.mock("react-native-appsflyer", () => {});
jest.mock("@logrocket/react-native", () => {});
jest.mock("@expo/vector-icons", () => {});
jest.mock("expo-linear-gradient", () => {});
jest.mock("expo-image-manipulator", () => {});
jest.mock("expo-apple-authentication", () => {});
jest.mock("@react-native-google-signin/google-signin", () => {});
jest.mock("react-native-fbsdk-next", () => {});
jest.mock("expo-av", () => {});
jest.mock("expo-calendar", () => {});
jest.mock("expo-localization", () => {});
jest.mock("expo-linking", () => {});

jest.mock("react-native-config", () => ({
  MIXPANEL_API_KEY: "fake",
}));

jest.mock("mixpanel-react-native", () => ({
  __esModule: true,
  default: () => jest.fn(),
  Mixpanel: jest.fn(() => ({
    init: jest.fn(),
    getPeople: () => ({ set: jest.fn() }),
    reset: jest.fn(),
  })),
}));

jest.mock("expo-location", () => {
  return {
    getCurrentPositionAsync: jest.fn(),
    watchPositionAsync: jest.fn(),
    geocodeAsync: jest.fn(),
    reverseGeocodeAsync: jest.fn(),
  };
});

jest.mock("expo-constants", () => {
  return {
    manifest: {
      extra: {
        MIXPANEL_API_KEY: "fake",
      },
    },
  };
});

jest.mock("react-native-webview", () => {
  const { View } = require("react-native");
  return {
    WebView: View,
  };
});
