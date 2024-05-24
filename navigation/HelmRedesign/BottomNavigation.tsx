import {
  BottomTabScreenProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { StackScreenProps } from "@react-navigation/stack";
import { StyleSheet, TouchableOpacity } from "react-native";

import { DiscoverScreen } from "screens/HelmRedesign/Discover/DiscoverScreen";
import { HomeScreen } from "screens/HelmRedesign/Home/HomeScreen";
import { PartnersScreen } from "screens/HelmRedesign/Partners/PartnersScreen";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { useBottomSheet } from "screens/HelmRedesign/components/BottomSheet";
import { TrackActionSheet } from "screens/HelmRedesign/components/TrackActionSheet";
import { PlusVector } from "screens/HelmRedesign/images/PlusVector";
import { ProfileNavigator } from "./ProfileNavigator";
import { DiscoverVector } from "./images/DiscoverVector";
import { HomeVector } from "./images/HomeVector";
import { PartnersVector } from "./images/PartnersVector";
import { ProfileVector } from "./images/ProfileVector";
import { BottomTabParamList, RootStackParamList } from "./types";
import { analyticsService } from "services/analytics";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";
import Colors from "constants/Colors";

const Tab = createBottomTabNavigator<BottomTabParamList>();

function HomeTab() {
  return (
    <ScreenWrapper paddingHorizontal={0}>
      <HomeScreen />
    </ScreenWrapper>
  );
}

function TrackTab() {
  return null;
}

function PartnersTab({
  navigation,
  route,
}: BottomTabScreenProps<BottomTabParamList, "PartnersTab">) {
  return (
    <ScreenWrapper style={styles.webView}>
      <PartnersScreen navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

function DiscoverTab({
  navigation,
  route,
}: BottomTabScreenProps<BottomTabParamList, "DiscoverTab">) {
  return (
    <ScreenWrapper style={styles.webView}>
      <DiscoverScreen navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

export function BottomNavigationScreen({
  route,
}: StackScreenProps<RootStackParamList, "BottomNavigation">) {
  const { ref, sheetIndex, openSheet } = useBottomSheet();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  return (
    <>
      <Tab.Navigator
        initialRouteName="HomeTab"
        screenOptions={{
          tabBarActiveTintColor: "#000",
          tabBarLabelStyle: {
            fontWeight: "bold",
          },
          headerRightContainerStyle: {
            paddingRight: 20,
          },
          headerLeftContainerStyle: {
            paddingLeft: 20,
          },
          tabBarStyle: {
            height: 90,
            paddingTop: 10,
          },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeTab}
          listeners={() => ({
            tabPress: () => {
              analyticsService.track({
                event: "home_tab_tapped",
                userId: loggedInUserId,
              });
            },
          })}
          options={{
            tabBarLabel: route.params.homeLabel,
            title: "",
            header: () => null,
            tabBarIcon: ({ focused }) => <HomeVector focused={focused} />,
          }}
        />
        <Tab.Screen
          name="PartnersTab"
          component={PartnersTab}
          options={{
            tabBarLabel: route.params.partnersLabel,
            title: "",
            tabBarIcon: ({ focused }) => <PartnersVector focused={focused} />,
          }}
        />
        <Tab.Screen
          name="TrackTab"
          component={TrackTab}
          options={{
            tabBarLabel: "",
            tabBarAccessibilityLabel: route.params.trackLabel,
            tabBarButton: () => {
              return (
                <TouchableOpacity
                  accessibilityLabel="Track an action"
                  onPress={()=>openSheet("plus_button",true)}
                >
                  <PlusVector />
                </TouchableOpacity>
              );
            },
          }}
        />
        <Tab.Screen
          name="DiscoverTab"
          component={DiscoverTab}
          listeners={() => ({
            tabPress: () => {
              analyticsService.track({
                event: "discover_tab_tapped",
                userId: loggedInUserId,
              });
            },
          })}
          options={{
            tabBarLabel: route.params.discoverLabel,
            title: "",
            tabBarIcon: ({ focused }) => <DiscoverVector focused={focused} />,
          }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileNavigator}
          listeners={() => ({
            tabPress: () => {
              analyticsService.track({
                event: "profile_button_tapped",
                userId: loggedInUserId,
              });
            },
          })}
          options={{
            tabBarLabel: route.params.profileLabel,
            title: "",
            header: () => null,
            
            tabBarIcon: ({ focused }) => <ProfileVector focused={focused} />,
          }}
        />
      </Tab.Navigator>
      <TrackActionSheet index={sheetIndex} bottomSheetRef={ref} />
    </>
  );
}

const styles = StyleSheet.create({
  webView: {
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },
  whiteBackground: {
    backgroundColor: Colors.white,
  },
});
