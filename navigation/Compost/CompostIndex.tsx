import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Colors from "constants/Colors";
import { useRecoilValue } from "recoil";
import { BottomTabParamList } from "../tabs/types";
import HomeIcon from "../../assets/svg/HomeBeta.svg";
import  HomeInProgress from "../../assets/svg/HomeIcon.svg";
import Leaf from "../../assets/svg/Leaf.svg";
import Trophy from "../../assets/svg/Reward.svg";
import RewardSelected from "../../assets/svg/RewardSelected.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { Linking, StyleSheet, Text, View } from "react-native";
import CompostHomeScreen from "screens/Beta/CompostHomeScreen/CompostHome";
import Reward from "screens/Beta/Reward/Reward";
import SelectedLeaf from '../../assets/svg/SelectedLeaf.svg'
import Typography from "constants/Typography";
import InAppBrowser from "react-native-inappbrowser-reborn";
const BottomTab = createBottomTabNavigator<BottomTabParamList>();

export default function CompostBottomTabNavigator({ navigation }) {
  const language = useRecoilValue(LanguageData);
  const insets = useSafeAreaInsets();
  const handleLearnPress = async (e: any) => {
    e.preventDefault();
    const url = "https://www.dashboard.earth/mvp/learn";

    if (await InAppBrowser.isAvailable()) {
      await InAppBrowser.open(url);
    } else {
      Linking.openURL(url);
    }
  };

  return (
    <>
      <BottomTab.Navigator
        screenOptions={{
          lazy: false,
          tabBarStyle: {
            backgroundColor: Colors.white,
            height: 62 + insets.bottom,
            borderTopWidth: 0.5,
            borderTopColor: "#3C3C432B",
            paddingBottom: insets.bottom > 4 ? insets.bottom - 4 : 5,
          },
          tabBarIconStyle: { flex: undefined, height: 37 },
          tabBarLabelStyle: {
            color: Colors.white,
            fontFamily: "gilroy-bold",
            fontSize: 13,
            textTransform: "uppercase",
          },
        }}
        barStyle={{ backgroundColor: Colors.white }}
        initialRouteName="CompostHome"
      >
        <BottomTab.Screen
          name={"CompostHome"}
          component={CompostHomeScreen}
          listeners={() => ({
            tabPress: () => {
            },
          })}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  { fontWeight: "700"  },
                  styles.bottomSheetLabel,
                ]}
              >{`${
                LanguageTranslation("NAVBAR_HOME_BUTTON", language) || "Home"
              }`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <HomeInProgress /> : <HomeIcon />,
          }}
        />
        <BottomTab.Screen
          name={"Learn"}
          component={View}
          listeners={() => ({
            tabPress: handleLearnPress,
          })}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  { fontWeight: "700"  },
                  styles.bottomSheetLabel,
                ]}
              >{`${
                LanguageTranslation("", language) || "Learn"
              }`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? < SelectedLeaf/> : <Leaf />,
          }}
        />
        <BottomTab.Screen
          name={"Reward"}
          component={Reward}
          listeners={() => ({
            tabPress: () => {

            },
          })}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  { fontWeight:  "700" },
                  styles.bottomSheetLabel,
                ]}
              >{`${
                LanguageTranslation("", language) || "Rewards"
              }`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <RewardSelected /> : <Trophy />,
          }}
        />
      </BottomTab.Navigator>
    </>
  );
}
const styles = StyleSheet.create({
  bottomSheetLabel: {
    textTransform: "none",
    // fontSize: 15,
    ...Typography.bottomText,
    color: Colors.primaryGround900,
  },
});
