import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Colors from "constants/Colors";
import { useRecoilValue } from "recoil";
import { BottomTabParamList } from "../tabs/types";
import HomeIcon from "../../assets/svg/HomeBeta.svg";
import HomeInProgress from "../../assets/svg/HomeIcon.svg";
import Leaf from "../../assets/svg/Leaf.svg";
import Trophy from "../../assets/svg/Reward.svg";
import RewardSelected from "../../assets/svg/RewardSelected.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { StyleSheet, Text, View, Dimensions } from "react-native";
import SelectedLeaf from "../../assets/svg/SelectedLeaf.svg";
import Typography from "constants/Typography";
import { openUrlWithBrowser } from "utils/url";
import { learnURI } from "services/links";
import { analyticsService } from "services/analytics";
import DashboardNavigator from "./tab/dashboard";
import RewardNavigator from "./tab/Reward";
import CompostAction from "screens/Beta/CompostHomeScreen/Component/CompostAction";
import CompostTooltip from "components/CompostTooltip";
import CompostActionTooltip from "components/CompostActionTooltip";
import { useUserSettings } from "context/UserSettingsProvider";
const BottomTab = createBottomTabNavigator<BottomTabParamList>();

export default function CompostBottomTabNavigator() {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { showCompostTooltip, setFirstLaunchCompleted } = useUserSettings();

  const insets = useSafeAreaInsets();
  const handleLearnPress = async (e: any) => {
    e.preventDefault();
    analyticsService.track({
      event: "MVP_learn_tab_clicked",
      userId: loggedInUserId,
    });
    openUrlWithBrowser(learnURI);
  };

  const closeTooltip = () => {
    setFirstLaunchCompleted();
  }

  console.log(`height ${Dimensions.get("window").height}`);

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
          component={DashboardNavigator}
          listeners={({ navigation }) => ({
            tabPress: () => {
              navigation.navigate("CompostHome");
            },
          })}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[{ fontWeight: "700" }, styles.bottomSheetLabel]}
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
          name={"Reward"}
          component={RewardNavigator}
          listeners={({ navigation }) => ({
            tabPress: () => {
              analyticsService.track({
                event: "MVP_rewards_tab_clicked",
                userId: loggedInUserId,
              });
              navigation.navigate("Reward");
            },
          })}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[{ fontWeight: "700" }, styles.bottomSheetLabel]}
              >{`${LanguageTranslation("", language) || "Rewards"}`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <RewardSelected /> : <Trophy />,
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
                style={[{ fontWeight: "700" }, styles.bottomSheetLabel]}
              >{`${LanguageTranslation("", language) || "Learn"}`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <SelectedLeaf /> : <Leaf />,
          }}
        />
      </BottomTab.Navigator>
      {showCompostTooltip ? <CompostActionTooltip onTooltipClose={closeTooltip} /> : null}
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
