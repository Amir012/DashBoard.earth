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
