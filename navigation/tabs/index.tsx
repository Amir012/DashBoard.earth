import React, { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Colors from "constants/Colors";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { useMutation, useQuery } from "@apollo/client";
import { analytics } from "services/analytics";
import { BottomTabParamList } from "./types";
import ActionsNavigator from "./actions";
import DashboardNavigator from "./dashboard";
import ActiveUser from "./icons/ActiveUser.svg";
import PartnersActive from "../../assets/svg/partners-active";
import Partners from "../../assets/svg/partners";
import User from "../../assets/svg/User.svg";
import Program from "../../assets/svg/Program.svg";
import InactiveProgram from "../../assets/svg/InactiveProgram.svg";
import { useSegment } from "hooks/useSegment";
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
        (item:any) => item?.entity?.displayName
      );
      if (selectedData) {
        analytics.getPeople().union("org_memberships", [selectedData]);
      }
    }
  }, [data]);

  useEffect(() => {
    (async () => {
      const userId: any = await AsyncStorage.getItem("USER_ID");
      Segment?.cio?.track(userId, { name: "navigation - discover" });
      analytics.track("navigation - discover");
    })();
  }, []);
  return (
    <>
      <BottomTab.Navigator
        screenOptions={{
          lazy: false,
          tabBarInactiveBackgroundColor: Colors.bottomeBoldBlue,
          tabBarActiveTintColor: Colors.activeButtonColor,
          tabBarInactiveTintColor: Colors.white,
          tabBarStyle: {
            backgroundColor: Colors.bottomeBoldBlue,
            height: 62 + insets.bottom,
            borderTopWidth: 1,
            borderTopColor: Colors.progressBar,
            paddingLeft: !IsPartnerTrackAvaiable ? 180 : 0,
            paddingRight: !IsPartnerTrackAvaiable ? 30: 0,
            paddingBottom: insets.bottom > 4 ? insets.bottom - 4 : 5,
          },
          tabBarIconStyle: { flex: undefined, height: 37 },
          tabBarLabelStyle: {
            fontFamily: "gilroy-bold",
            fontSize: 13,
            textTransform: "uppercase",
          },
        }}
        barStyle={{ backgroundColor: "green" }}
        initialRouteName="ProgramDiscoveryList"
      >
        <BottomTab.Screen
          name={`${LanguageTranslation("PROGRAMS", language) || "Programs"}`}
          component={ActionsNavigator}
          listeners={({ navigation }) => ({
            tabPress: () => {
              navigation.navigate("ProgramDiscoveryList");
              analytics.track("navigation - programs");
              Segment?.cio?.track(loggedInUserId, {
                name: "navigation - programs",
              });
              setUserAction(true);
              hasBranchDeepLinkValue(true);
            },
          })}
          options={{
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? <Program /> : <InactiveProgram />,
          }}
        />
        {IsPartnerTrackAvaiable && (
          <BottomTab.Screen
            name={`${
              LanguageTranslation("PRIMARY_NAV_PARTNERS", language) ||
              "PARTNERS"
            }`}
            component={PartnersNavigator}
            listeners={{
              tabPress: () => {
                setUserAction(true);
                hasBranchDeepLinkValue(true);
                analytics.track("clicked partner tab");
                Segment?.cio?.track(loggedInUserId, {
                  name: "clicked partner tab",
                });
              },
            }}
            options={{
              tabBarHideOnKeyboard: true,
              headerShown: false,
              tabBarIcon: ({ focused }) =>
                focused ? <PartnersActive /> : <Partners />,
              title: LanguageTranslation("PRIMARY_NAV_PARTNERS", language),
            }}
          />
        )}

        <BottomTab.Screen
          name={`${LanguageTranslation("YOU", language) || "You"}`}
          component={DashboardNavigator}
          listeners={{
            tabPress: () => {
              analytics.track("navigation - my dashboard");
              Segment?.cio?.track(loggedInUserId, {
                name: "navigation - my dashboard",
              });
              setUserAction(true);
              hasBranchDeepLinkValue(true);
              navigation.navigate("MyDashboard");
            },
          }}
          options={{
            tabBarHideOnKeyboard: true,
            headerShown: false,
            tabBarIcon: ({ focused }) => (focused ? <ActiveUser /> : <User />),
            title: LanguageTranslation("YOU", language),
          }}
        />
      </BottomTab.Navigator>
    </>
  );
}
