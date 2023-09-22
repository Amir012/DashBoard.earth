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
import { StyleSheet, Text } from "react-native";
import CompostHomeScreen from "screens/Beta/CompostHomeScreen/CompostHome";
import Reward from "screens/Beta/Reward/Reward";
import Learn from "screens/Beta/Learn/Learn";
import SelectedLeaf from '../../assets/svg/SelectedLeaf.svg'
const BottomTab = createBottomTabNavigator<BottomTabParamList>();

export default function CompostBottomTabNavigator({ navigation }) {
  const language = useRecoilValue(LanguageData);
  const insets = useSafeAreaInsets();

  return (
    <>
      <BottomTab.Navigator
        screenOptions={{
          lazy: false,
          tabBarInactiveBackgroundColor: Colors.CompostBottomBar,
          tabBarActiveTintColor: Colors.activeButtonColor,
          tabBarInactiveTintColor: Colors.white,
          tabBarStyle: {
            backgroundColor: Colors.CompostBottomBar,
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
        barStyle={{ backgroundColor: "green" }}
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
                  { fontWeight: focused ? "700" : "400" },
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
          component={Learn}
          listeners={() => ({
            tabPress: () => {
            },
          })}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  { fontWeight: focused ? "700" : "400" },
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
                  { fontWeight: focused ? "700" : "400" },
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
    fontSize: 15,
    color: Colors.primaryGround900,
  },
});
