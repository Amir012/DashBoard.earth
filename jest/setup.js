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
jest.mock("mixpanel-react-native", () => {});
jest.mock("react-native-branch", () => {});
jest.mock("react-native-appsflyer", () => {});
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
