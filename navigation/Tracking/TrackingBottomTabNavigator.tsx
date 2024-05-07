import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Colors from "constants/Colors";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId, setDefaultTabKey } from "services/state";
import { StyleSheet, Text, View } from "react-native";
import Typography from "constants/Typography";
import { analyticsService } from "services/analytics";
import DashboardNavigator from "./tab/dashboard";
import RewardNavigator from "./tab/Reward";
import global from "../../services/global";
import Track from "../../assets/svg/Track.svg";
import TrackFocused from "../../assets/svg/TrackFocused.svg";
import Reward from "../../assets/svg/Reward.svg";
import RewardFocused from "../../assets/svg/RewardFocused.svg";
import Partners from "../../assets/svg/PartnersIcon.svg";
import PartnersFocused from "../../assets/svg/PartnersFocused.svg";
import Explore from "../../assets/svg/Explore.svg";
import ExploreFocused from "../../assets/svg/ExploreFocused.svg";
import CompostHeader from "components/CompostHeader";
import MenuIconHeader from "components/MenuIconHeader";
import SproutsHeader from "components/SproutsHeader";
import { useNavigation } from "@react-navigation/native";
import PartnerWebView from "screens/PartnerWebView/Partner";
import { useUserSettings } from "context/UserProvider";
import CompostActionTooltip from "components/CompostActionTooltip";
import { TooltipStep } from "types/tooltip";
import ExploreWebView from "screens/ExploreWebView/ExploreWebView";

type BottomTabParamList = {
  Track: undefined;
  Reward: undefined;
  Explore: undefined;
  Partners: undefined;
};

const BottomTab = createBottomTabNavigator<BottomTabParamList>();

export default function TrackingBottomTabNavigator() {
  const navigation = useNavigation<any>();
  const language = useRecoilValue(LanguageData);
  const setDefaultTab = useSetRecoilState(setDefaultTabKey);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { showTrackingTooltip, tooltipStep, setFirstLaunchCompleted } =
    useUserSettings();

  const insets = useSafeAreaInsets();

  const HandleNavigationUserProfile = () => {
    analyticsService.track({
      event: "you_page_viewed",
      userId: loggedInUserId,
    });
    navigation.navigate("UserProfile");
  };

  const handleNavigationStreak = () => {
    analyticsService.track({
      event: "clicked_streaks",
      userId: loggedInUserId,
    });
    setDefaultTab(true);
    navigation.navigate("Reward");
  };

  const handleNavigationSprout = () => {
    analyticsService.track({
      event: "clicked_sprouts",
      userId: loggedInUserId,
    });
    setDefaultTab(true);
    navigation.navigate("Reward");
  };

  const closeTooltip = () => {
    setFirstLaunchCompleted();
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
        initialRouteName="Track"
      >
        <BottomTab.Screen
          name={"Track"}
          component={DashboardNavigator}
          listeners={({ navigation }) => ({
            tabPress: (e) => {
              e.preventDefault();
              setDefaultTab(true);
              analyticsService.track({
                event: "track_tab_tapped",
                userId: loggedInUserId,
              });

              navigation.navigate("Track");
            },
          })}
          options={{
            tabBarLabel: ({}) => (
              <Text
                style={[{ fontWeight: "700" }, styles.bottomSheetLabel]}
              >{`${
                LanguageTranslation("NAVBAR_TRACK", language) || "Track"
              }`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerStyle: {
              backgroundColor: Colors.white,
            },
            headerBackground: () => (
              <View style={styles.headerbackgroundTrack} />
            ),
            headerTitleContainerStyle: styles.headerTitle_2,
            headerTitle: () => (
              <CompostHeader
                leftAction={
                  <MenuIconHeader onPress={HandleNavigationUserProfile} />
                }
                rightAction={
                  <SproutsHeader
                    SingleSproutCount={LanguageTranslation(
                      "HOME_POINT_COUNTER_SINGLE",
                      language
                    )}
                    MultipleSproutCount={LanguageTranslation(
                      "HOME_POINT_COUNTER_MULTIPLE",
                      language
                    )}
                    StreakCount={LanguageTranslation(
                      "MVP_STREAK_COUNTER",
                      language
                    )}
                    OnpresStreak={handleNavigationStreak}
                    OnpressSprout={handleNavigationSprout}
                  />
                }
              />
            ),
            tabBarIcon: ({ focused }) =>
              focused ? <TrackFocused /> : <Track />,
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
              >{`${
                LanguageTranslation("NAVBAR_REWARDS", language) || "Rewards"
              }`}</Text>
            ),
            headerBackground: () => <View style={styles.headerBackground} />,
            headerTitleContainerStyle: styles.headerTitle,
            headerTitle: () => (
              <CompostHeader
                leftAction={
                  <MenuIconHeader onPress={HandleNavigationUserProfile} />
                }
                rightAction={
                  <SproutsHeader
                    SingleSproutCount={LanguageTranslation(
                      "HOME_POINT_COUNTER_SINGLE",
                      language
                    )}
                    MultipleSproutCount={LanguageTranslation(
                      "HOME_POINT_COUNTER_MULTIPLE",
                      language
                    )}
                    StreakCount={LanguageTranslation(
                      "MVP_STREAK_COUNTER",
                      language
                    )}
                    OnpresStreak={handleNavigationStreak}
                    OnpressSprout={handleNavigationSprout}
                  />
                }
              />
            ),
            tabBarHideOnKeyboard: true,
            tabBarIcon: ({ focused }) =>
              focused ? <RewardFocused /> : <Reward />,
          }}
        />
        <BottomTab.Screen
          name={"ExploreWebView"}
          component={ExploreWebView}
          listeners={({ navigation }) => ({
            tabPress: () => {
              global.modal_previous_screen = "Action_tab";
              if (global.partnerTabclicked) {
                global.partnerTabclicked = false;
                navigation.replace("ActionFirstScreen");
              } else {
                navigation.navigate("ExploreWebView");
                analyticsService.track({
                  event: "action_tab_tapped",
                  userId: loggedInUserId,
                });
              }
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
                LanguageTranslation("NAVBAR_EXPLORE", language) || "Explore"
              }`}</Text>
            ),
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <ExploreFocused /> : <Explore />,
          }}
        />
        <BottomTab.Screen
          name={"PartnerWebView"}
          component={PartnerWebView}
          listeners={{
            tabPress: () => {
              global.modal_previous_screen = "localPartner_tab";
              analyticsService.track({
                event: "partner_tab_clicked",
                userId: loggedInUserId,
              });
            },
          }}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                numberOfLines={1}
                style={[
                  { fontWeight: focused ? "700" : "400" },
                  styles.bottomSheetLabel,
                ]}
              >{`${
                LanguageTranslation("NAVBAR_PARTNERS_BUTTON", language) ||
                "Partners"
              }`}</Text>
            ),
            headerShown: false,
            tabBarHideOnKeyboard: false,
            tabBarIcon: ({ focused }) =>
              focused ? <PartnersFocused /> : <Partners />,
          }}
        />
      </BottomTab.Navigator>
      {showTrackingTooltip && tooltipStep !== undefined ? (
        <CompostActionTooltip
          onTooltipClose={closeTooltip}
          step={TooltipStep.COMPOST}
        />
      ) : null}
    </>
  );
}
const styles = StyleSheet.create({
  headerBackground: { flex: 1, backgroundColor: Colors.fff_white },
  headerTitle: {
    width: "100%",
    backgroundColor: Colors.fff_white,
  },
  headerTitle_2: {
    width: "100%",
    backgroundColor: Colors.LightGreen,
  },
  headerbackgroundTrack: {
    flex: 1,
    backgroundColor: Colors.LightGreen,
  },
  bottomSheetLabel: {
    textTransform: "none",
    // fontSize: 15,
    ...Typography.bottomText,
    color: Colors.primaryGround900,
  },
});
