import React from "react";

import { StackNavigationProp } from "@react-navigation/stack";
import { ActivityIndicator } from "react-native";

import Colors from "constants/Colors";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import { OnboardingFirstScreen } from "screens/OnboardingScreens/OnboardingFirstScreen";
import { ScreenWrapper } from "./ScreenWrapper";
import { useInitialData } from "./hooks/useInitialData";
import { useSignUp } from "./hooks/useSignUp";

export function LoadingScreen({
  navigation,
}: {
  navigation: StackNavigationProp<RootStackParamList>;
}) {
  const { loading: checkingSignUp } = useSignUp();
  const { isLoggedIn, loading } = useInitialData();

  React.useEffect(() => {
    if (isLoggedIn && !checkingSignUp && !loading) {
      navigation.replace("BottomNavigation");
    }
  }, [isLoggedIn, checkingSignUp, loading]);

  if (checkingSignUp || loading) {
    return (
      <ScreenWrapper>
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      </ScreenWrapper>
    );
  }

  if (!isLoggedIn) {
    return <OnboardingFirstScreen {...{ navigation }} />;
  }
}
