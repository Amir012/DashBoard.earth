import React from "react";

import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { useQuery } from "@apollo/client";
import { useRecoilValue } from "recoil";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { Button } from "react-native-paper";

import Colors from "constants/Colors";
import { CURRENT_USER_DATA } from "modules/Auth";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserInfo,
} from "services/state";
import { RootTabParamList } from "navigation/HelmRedesign/types";

import { LanguagePreferences } from "./components/LanguagePreferences";
import { ProfileImage } from "./components/ProfileImage";
import { NotificationPreferences } from "./components/NotificationPreferences";
import { ResetPassword } from "./components/ResetPassword";
import PrimaryButton from "../components/PrimaryButton";

type Props = BottomTabScreenProps<RootTabParamList, "Profile">;

export function ProfileScreen({ navigation }: Props) {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: userImpactData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  const handleDeleteAccount = React.useCallback(() => {
    navigation.navigate("AccountDeletionScreen");
  }, []);

  const handleLogout = React.useCallback(() => {}, []);

  const handleReset = React.useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Loading" }],
    });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>
        Hey, {userImpactData?.getCurrentUser?.userSetting.firstName}!
      </Text>
      <ProfileImage
        displayName={userImpactData?.getCurrentUser?.displayName}
        imageUrl={userImpactData?.getCurrentUser?.profilePicture?.url}
      />
      <LanguagePreferences onSave={handleReset} />
      <NotificationPreferences />
      <ResetPassword />
      <View style={styles.controls}>
        <PrimaryButton titleText="Logout" onPress={handleLogout} />
        <Button onPress={handleDeleteAccount}>Delete Account</Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
  },
  header: {
    fontSize: 28,
    fontFamily: "Gilroy-extrabold",
    lineHeight: 28,
    fontWeight: "800",
    paddingVertical: 12,
    textAlign: "center",
    color: Colors.newGreenColor,
  },
  controls: {
    marginTop: 20,
  },
});
