import React from "react";

import {
  StackScreenProps,
  createStackNavigator,
} from "@react-navigation/stack";
import { StyleSheet } from "react-native";

import { ProfileNavigatorParamList } from "./types";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { ProfileScreen } from "screens/HelmRedesign/Profile/ProfileScreen";
import ResetPasswordScreen from "screens/userSettingScreen/ResetPasswordScreen";
import AccountDeletionScreen from "screens/HelmRedesign/Profile/AccountDeleteScreen";
import DeleteQueryScreen from "screens/HelmRedesign/Profile/DeleteQueryScreen";
import DeleteConfirmationScreen from "screens/HelmRedesign/Profile/ConfirmationScreen";
import UserAvatarScreen from "screens/UserAvatarScreen";

const Stack = createStackNavigator<ProfileNavigatorParamList>();

function ProfileHomeScreen({
  navigation,
  route,
}: StackScreenProps<ProfileNavigatorParamList, "Profile">) {
  return (
    <ScreenWrapper style={styles.whiteBackground}>
      <ProfileScreen navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

export function ProfileNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Profile"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Profile" component={ProfileHomeScreen} />
      <Stack.Screen
        name="ResetPasswordScreen"
        component={ResetPasswordScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AccountDeletionScreen"
        component={AccountDeletionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="DeleteQueryScreen"
        component={DeleteQueryScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="DeleteConfirmationScreen"
        component={DeleteConfirmationScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="userAvatarScreen"
        component={UserAvatarScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  whiteBackground: {
    backgroundColor: "#FFF",
  },
});
