import React from "react";
import { render } from "@testing-library/react-native";
import { RootNavigator } from "../index";
import { NavigationContainer } from "@react-navigation/native";

// jest.mock("react-native/Libraries/Utilities/Platform", () => ({
//   OS: "ios", // or 'ios'
//   select: () => null,
// }));

describe("Navigation", () => {
  it("renders the landing screen", () => {
    const { getByTestId } = render(
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    );

    const landingScreen = getByTestId("navigation-container");

    expect(landingScreen).toBeTruthy();
  });
});
