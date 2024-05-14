import {
  BottomTabScreenProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { StyleSheet } from "react-native";

import { DiscoverScreen } from "screens/HelmRedesign/Discover/DiscoverScreen";
import { HomeScreen } from "screens/HelmRedesign/Home/HomeScreen";
import { PartnersScreen } from "screens/HelmRedesign/Partners/PartnersScreen";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { PlusVector } from "screens/HelmRedesign/images/PlusVector";
import { ProfileNavigator } from "./ProfileNavigator";
import { DiscoverVector } from "./images/DiscoverVector";
import { HomeVector } from "./images/HomeVector";
import { PartnersVector } from "./images/PartnersVector";
import { ProfileVector } from "./images/ProfileVector";
import { BottomTabParamList } from "./types";

const Tab = createBottomTabNavigator<BottomTabParamList>();

function HomeTab() {
  return (
    <ScreenWrapper>
      <HomeScreen />
    </ScreenWrapper>
  );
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
  homeLabel = "Home",
  partnersLabel = "Partners",
  trackLabel = "Track",
  discoverLabel = "Discover",
  profileLabel = "Profile",
}: {
  homeLabel?: string;
  partnersLabel?: string;
  trackLabel?: string;
  discoverLabel?: string;
  profileLabel?: string;
}) {
  return (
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
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeTab}
        options={{
          tabBarLabel: homeLabel,
          title: "",
          header: () => null,
          tabBarIcon: ({ focused }) => <HomeVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="PartnersTab"
        component={PartnersTab}
        options={{
          tabBarLabel: partnersLabel,
          title: "",
          tabBarIcon: ({ focused }) => <PartnersVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="TrackTab"
        component={HomeScreen}
        options={{
          tabBarLabel: "",
          tabBarAccessibilityLabel: trackLabel,
          tabBarIcon: () => <PlusVector />,
          tabBarItemStyle: { height: 70 },
        }}
      />
      <Tab.Screen
        name="DiscoverTab"
        component={DiscoverTab}
        options={{
          tabBarLabel: discoverLabel,
          title: "",
          tabBarIcon: ({ focused }) => <DiscoverVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileNavigator}
        options={{
          tabBarLabel: profileLabel,
          title: "",
          header: () => null,
          tabBarIcon: ({ focused }) => <ProfileVector focused={focused} />,
        }}
      />
    </Tab.Navigator>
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
    backgroundColor: "#FFF",
  },
});
