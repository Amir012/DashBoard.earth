import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Colors from "constants/Colors";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { useMutation, useQuery } from "@apollo/client";
import { analytics } from "services/analytics";
import { BottomTabParamList } from "./types";
import ActionsNavigator from "./actions";
import DashboardNavigator from "./dashboard";
import ActiveUser from "../../assets/svg/ActiveUser.svg";
import PartnersActive from "../../assets/svg/partners-active.svg";
import Partners from "../../assets/svg/partners.svg";
import HomeInProgress from "../../assets/svg/HomeInProgress.svg";
import Home from "../../assets/svg/Home.svg";
import ActionProgress from "../../assets/svg/ActionProgress.svg";
import User from "../../assets/svg/UserActive.svg";
import Action from "../../assets/svg/Action.svg";
import { useSegment } from "hooks/useSegment";
import global from "../../services/global";
import {
  BranchParamsList,
  LoggedInUserId,
  userActionState,
  hasBranchDeepLink,
  JoinNewPath,
  partnerTrackAvaiable,
} from "../../services/state";
import {
  GET_ORGANIZATION,
  CREATE_MEMBERSHIP_MUTATION,
} from "../../modules/Actions";
import { useRoute } from "@react-navigation/native";

import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { GET_USER_MEMBERSHIP } from "modules/Program";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PartnersNavigator from "./partners";
import HomeScreen from "screens/HomeScreen/Homescreen";
import ActionScreen from "screens/Action/ActionScreen";
import { StyleSheet, Text } from "react-native";
const BottomTab = createBottomTabNavigator<BottomTabParamList>();

export default function BottomTabNavigator({ navigation }) {
  const { Segment } = useSegment();
  const IsPartnerTrackAvaiable = useRecoilValue<any>(partnerTrackAvaiable);
  const language = useRecoilValue(LanguageData);
  const insets = useSafeAreaInsets();
  const hasBranchDeepLinkValue = useSetRecoilState(hasBranchDeepLink);
  const setJoinNewPath = useSetRecoilState(JoinNewPath);
  const fromJoinedPath = useRecoilValue(JoinNewPath);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setUserAction = useSetRecoilState(userActionState);
  const BranchParams = useRecoilValue<any>(BranchParamsList);
  const route = useRoute();

  const { data } = useQuery(GET_USER_MEMBERSHIP, {
    variables: { id: loggedInUserId },
    fetchPolicy: "network-only",
  });
  React.useEffect(() => {
    if (BranchParams?.orgId) {
      createMembership({
        variables: { actorId: loggedInUserId, entityId: BranchParams?.orgId },
        refetchQueries: [GET_ORGANIZATION],
      });
      const selectedData = data?.user?.membershipsByActorId?.nodes.map(
        (item: any) => item?.entity?.displayName
      );
      if (selectedData) {
        analytics.getPeople().union("org_memberships", [selectedData]);
      }
    }
  }, [data]);

  return (
    <>
      <BottomTab.Navigator
        screenOptions={{
          lazy: false,
          tabBarInactiveBackgroundColor: Colors.BottomGreen,
          tabBarActiveTintColor: Colors.activeButtonColor,
          tabBarInactiveTintColor: Colors.white,
          tabBarStyle: {
            backgroundColor: Colors.BottomGreen,
            height: 62 + insets.bottom,
            borderTopWidth: 1,
            borderTopColor: Colors.progressBar,
            paddingLeft: !IsPartnerTrackAvaiable ? 180 : 0,
            paddingRight: !IsPartnerTrackAvaiable ? 30 : 0,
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
        initialRouteName="HomeScreen"
      >
        <BottomTab.Screen
          name={`${
            LanguageTranslation("NAVBAR_HOME_BUTTON", language) || "Home"
          }`}
          component={HomeScreen}
          listeners={() => ({
            tabPress: () => {
              analytics.track("home_tab_tapped", {});
              Segment?.cio?.track(loggedInUserId, {
                name: "home_tab_tapped",
                data: {},
              });
              // if (global.partnerTabclicked) {
              //   global.partnerTabclicked = false
              //   navigation.replace("ProgramDiscoveryList");
              // } else {
              // }

              // setUserAction(true);
              // hasBranchDeepLinkValue(true);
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
              focused ? <HomeInProgress /> : <Home />,
          }}
        />
        <BottomTab.Screen
          name={`${
            LanguageTranslation("NAVBAR_ACTIONS_BUTTON", language) || "Actions"
          }`}
          component={ActionsNavigator} //ActionScreen
          listeners={() => ({
            tabPress: () => {
              if (global.partnerTabclicked) {
                global.partnerTabclicked = false;
                navigation.replace("ActionFirstScreen"); //ProgramDiscoveryList
              } else {
                navigation.navigate("ActionFirstScreen"); //ProgramDiscoveryList
                analytics.track("action_tab_tapped");
                Segment?.cio?.track(loggedInUserId, {
                  name: "action_tab_tapped",
                });
              }
              setUserAction(true);
              hasBranchDeepLinkValue(true);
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
                LanguageTranslation("NAVBAR_ACTIONS_BUTTON", language) ||
                "Actions"
              }`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <ActionProgress /> : <Action />,
          }}
        />
        {IsPartnerTrackAvaiable && (
          <BottomTab.Screen
            name={`${
              LanguageTranslation("NAVBAR_PARTNERS_BUTTON", language) ||
              "PARTNERS"
            }`}
            component={PartnersNavigator}
            listeners={{
              tabPress: () => {
                setUserAction(true);
                hasBranchDeepLinkValue(true);
                analytics.track("partner_tab_clicked");
                Segment?.cio?.track(loggedInUserId, {
                  name: "partner_tab_clicked",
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
                  "PARTNERS"
                }`}</Text>
              ),
              tabBarHideOnKeyboard: true,
              headerShown: false,
              tabBarIcon: ({ focused }) =>
                focused ? <Partners /> : <PartnersActive />,
              title: LanguageTranslation("NAVBAR_PARTNERS_BUTTON", language),
            }}
          />
        )}
        <BottomTab.Screen
          name={`${LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me"}`}
          component={DashboardNavigator}
          listeners={{
            tabPress: () => {
              if (global.meTabClicked) {
                global.meTabClicked = false;
                navigation.replace("MyDashboard");
              } else {
                navigation.navigate("MyDashboard");
              }
              setUserAction(true);
              hasBranchDeepLinkValue(true);
            },
          }}
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={[
                  { fontWeight: focused ? "700" : "400" },
                  styles.bottomSheetLabel,
                ]}
              >{`${
                LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me"
              }`}</Text>
            ),
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) => (focused ? <User /> : <ActiveUser />),
            title: LanguageTranslation("Me", language),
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
    color: Colors.white,
  },
});
