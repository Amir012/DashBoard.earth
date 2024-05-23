import React, { useEffect } from "react";

import { StackNavigationProp } from "@react-navigation/stack";
import { ActivityIndicator } from "react-native";

import Colors from "constants/Colors";
import { RootStackParamList } from "navigation/HelmRedesign/types";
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

  useEffect(() => {
    if (!checkingSignUp && !loading) {
      if (isLoggedIn) {
        navigation.reset({
          index: 0,
          routes: [{ name: "BottomNavigation" }],
        });
      } else if (!isLoggedIn) {
        navigation.replace("Welcome1");
      }
    }
  }, [isLoggedIn, checkingSignUp, loading]);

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
