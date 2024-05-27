import React, { useEffect, useState } from "react";

import { StackNavigationProp } from "@react-navigation/stack";
import { ActivityIndicator, Platform } from "react-native";

import Colors from "constants/Colors";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import { ScreenWrapper } from "./ScreenWrapper";
import { useInitialData } from "./hooks/useInitialData";
import { useSignUp } from "./hooks/useSignUp";
import Constants from "expo-constants";
import { useQuery } from "@apollo/client";
import { VERSION_CHECK } from "modules/Auth";
import CompareVersion from "utils/VersionCheck";

export function LoadingScreen({
  navigation,
}: {
  navigation: StackNavigationProp<RootStackParamList>;
}) {
  const { loading: checkingSignUp } = useSignUp();
  const { isLoggedIn, loading } = useInitialData();

  const { data: appVersionResponse, loading: appVersionLoading } = useQuery(
    VERSION_CHECK,
    {
      fetchPolicy: "network-only",
    }
  );

  useEffect(() => {
    if (!checkingSignUp && !loading && !appVersionLoading) {
      const needsUpdate = checkVersion();
      if (needsUpdate) {
        navigation.replace("AppUpdateScreen");
      } else if (isLoggedIn) {
        navigation.reset({
          index: 0,
          routes: [{ name: "BottomNavigation" }],
        });
      } else if (!isLoggedIn) {
        navigation.replace("Welcome1");
      }
    }
  }, [isLoggedIn, checkingSignUp, loading, appVersionLoading]);

  const checkVersion = () => {
    let appJSONVersion =
      Constants?.manifest2?.extra?.expoClient?.version ||
      Constants?.expoConfig?.extra?.expoClient?.version;

    let isoVersion = appVersionResponse?.appConstants?.nodes?.find(
      (version: any) => version?.name === "ios-version"
    );
    var androidVersion = appVersionResponse?.appConstants?.nodes?.find(
      (version: any) => version?.name === "android-version"
    );

    if (Platform.OS === "ios") {
      return CompareVersion(
        appJSONVersion,
        isoVersion?.value?.version?.replace(/[^\d.-]/g, "")
      );
    } else {
      return CompareVersion(
        appJSONVersion,
        androidVersion?.value?.version?.replace(/[^\d.-]/g, "")
      );
    }
  };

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
