import React from "react";

import { useApolloClient, useQuery } from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { StackScreenProps } from "@react-navigation/stack";
// @ts-ignore Cannot find module 'customerio-reactnative' or its corresponding type declarations.
import { CustomerIO } from "customerio-reactnative";
import * as Localization from "expo-localization";
import { useRecoilValue, useResetRecoilState } from "recoil";

import Colors from "constants/Colors";
import { useNotifications } from "context/NotificationsProvider";
import { useUserSettings } from "context/UserProvider";
import { useSegment } from "hooks/useSegment";
import { CURRENT_USER_DATA, IS_LOGGED_IN } from "modules/Auth";
import { ProfileNavigatorParamList } from "navigation/HelmRedesign/types";
import { analytics } from "services/analytics";
import { BranchParamsList, LoggedInUserId } from "services/state";
import { storageService } from "services/storage";
import { LanguageTranslation } from "utils/LanguageData";
import PrimaryButton from "../components/PrimaryButton";
import { LanguagePreferences } from "./components/LanguagePreferences";
import { NotificationPreferences } from "./components/NotificationPreferences";
import { ProfileImage } from "./components/ProfileImage";
import { ResetPassword } from "./components/ResetPassword";
import { GetCurrentUserQuery } from "graphql/__generated__/apiClient1/graphql";

type Props = StackScreenProps<ProfileNavigatorParamList, "Profile">;

export function ProfileScreen({ navigation }: Props) {
  const { Segment } = useSegment();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { deviceToken } = useNotifications();
  const { reset } = useUserSettings();
  const client = useApolloClient();
  const resetList: any = useResetRecoilState(LoggedInUserId);
  const BranchParams = useResetRecoilState(BranchParamsList);
  const [language, setLanguage] = React.useState<string | null>();

  const { data: userImpactData } = useQuery<GetCurrentUserQuery>(
    CURRENT_USER_DATA,
    {
      fetchPolicy: "network-only",
    }
  );

  React.useEffect(() => {
    setUpLanguage();
  }, []);

  const setUpLanguage = async () => {
    const localStoreLanguage = await storageService.getLanguage();

    if (localStoreLanguage) {
      setLanguage(localStoreLanguage as any);
    } else {
      const locales = await Localization.getLocales();
      const locale = locales[0].languageCode;

      storageService.setLanguage(locale);

      if (locale === "es") {
        setLanguage("es-mx");
      } else {
        setLanguage("en-us");
      }
    }
  };

  const handleLogout = async () => {
    analytics.track("logout", { "logged in": false });

    if (loggedInUserId != null) {
      Segment?.cio?.track(loggedInUserId, {
        name: "logout",
        data: { "logged in": false },
      });
    }

    CustomerIO?.clearIdentify();

    try {
      if (!__DEV__) {
        if (deviceToken && deviceToken !== "" && loggedInUserId) {
          Segment?.cio?.deleteDevice(loggedInUserId, deviceToken);
        }
      }
    } catch (error) {}

    AsyncStorage.removeItem("pagination");
    AsyncStorage.removeItem("ADDRESS");
    AsyncStorage.removeItem("currentDateForTransit");
    AsyncStorage.removeItem("currentDateForCompost");
    AsyncStorage.removeItem("currentDate");
    reset();
    storageService.removeUserId();
    storageService.removeUserNeighborhood();
    storageService.removeAccessToken().then(() => {
      client.writeQuery({
        query: IS_LOGGED_IN,
        data: {
          isLoggedIn: false,
        },
      });
      client.resetStore();
      resetList();
      BranchParams();

      analytics.reset();

      const rootNavigation = navigation.getParent();

      rootNavigation?.reset({
        index: 0,
        routes: [{ name: "LoadingScreen" }],
      });
    });
  };

  const handleReset = React.useCallback(() => {
    const rootNavigation = navigation.getParent();

    rootNavigation?.reset({
      index: 0,
      routes: [{ name: "LoadingScreen" }],
    });
  }, []);

  const handleResetPasswordNavigation = () => {
    navigation.navigate("ResetPasswordScreen");
  };

  const handleDeleteAccount = React.useCallback(() => {
    navigation.navigate("AccountDeletionScreen");
  }, []);

  const handleProfilePicture = () => {
    navigation.navigate("userAvatarScreen", {
      userImpactData,
      loggedInUserId,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <Text style={styles.header}>
        {LanguageTranslation("HEY", language) ?? "Hey"},{" "}
        {userImpactData?.getCurrentUser?.userSetting?.firstName}!
      </Text>
      <ProfileImage
        displayName={userImpactData?.getCurrentUser?.displayName ?? "D B"}
        imageUrl={userImpactData?.getCurrentUser?.profilePicture?.url}
        handleProfilePicture={handleProfilePicture}
      />
      <LanguagePreferences onSave={handleReset} language={language} />
      <NotificationPreferences />
      <ResetPassword onPress={handleResetPasswordNavigation} />
      <View style={styles.controls}>
        <PrimaryButton
          titleText={LanguageTranslation("LOGOUT", language) || "LOGOUT"}
          onPress={handleLogout}
        />
        <Button onPress={handleDeleteAccount} labelStyle={styles.logoutButton}>
          {LanguageTranslation("DELETE_ACCOUNT", language) ?? "Delete Account"}
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  header: {
    fontSize: 28,
    fontFamily: "Gilroy-extrabold",
    lineHeight: 28,
    fontWeight: "800",
    paddingVertical: 12,
    textAlign: "center",
    color: Colors.newGreenColor,
    marginTop: 40,
  },
  controls: {
    marginTop: 20,
  },
  logoutButton: {
    color: "#000",
    fontFamily: "Gilroy-extrabold",
    fontWeight: "800",
    textDecorationLine: "underline",
  },
});
