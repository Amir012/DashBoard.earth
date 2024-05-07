import { useEffect, useState } from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import * as Linking from "expo-linking";
import { ColorSchemeName, View } from "react-native";

import { DiscoverScreenTab } from "screens/HelmRedesign/DiscoverScreenTab";
import { HomeScreenTab } from "screens/HelmRedesign/HomeScreenTab";
import { PartnersScreenTab } from "screens/HelmRedesign/PartnersScreenTab";
import { ProfileScreenTab } from "screens/HelmRedesign/ProfileScreenTab";
import TrackPlus from "../../assets/svg/TrackPlus.svg";
import LinkingConfiguration from "../LinkingConfiguration";
import { DiscoverVector } from "./images/DiscoverVector";
import { HomeVector } from "./images/HomeVector";
import { PartnersVector } from "./images/PartnersVector";
import { ProfileVector } from "./images/ProfileVector";
import { RootTabParamList } from "./types";

const Tab = createBottomTabNavigator<RootTabParamList>();

function HomeScreen() {
  return (
    <View>
      <HomeScreenTab />
    </View>
  );
}

function PartnersScreen() {
  return (
    <View>
      <PartnersScreenTab />
    </View>
  );
}

function DiscoverScreen() {
  return (
    <View>
      <DiscoverScreenTab />
    </View>
  );
}

function ProfileScreen() {
  return (
    <View>
      <ProfileScreenTab />
    </View>
  );
}

function BottomNavigation({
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
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: "#000",
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: homeLabel,
          title: "",
          tabBarIcon: ({ focused }) => <HomeVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Partners"
        component={PartnersScreen}
        options={{
          tabBarLabel: partnersLabel,
          title: "",
          tabBarIcon: ({ focused }) => <PartnersVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Track"
        component={HomeScreen}
        options={{
          tabBarLabel: "",
          tabBarAccessibilityLabel: trackLabel,
          tabBarIcon: () => <TrackPlus />,
        }}
      />
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{
          tabBarLabel: discoverLabel,
          title: "",
          tabBarIcon: ({ focused }) => <DiscoverVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: profileLabel,
          title: "",
          tabBarIcon: ({ focused }) => <ProfileVector focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function HelmBottomNavigation({
  colorScheme,
}: {
  colorScheme: ColorSchemeName;
}) {
  const [data, setData] = useState<Linking.ParsedURL | null>(null);

  useEffect(() => {
    const getInitialUrl = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        const deepLinkData = Linking.parse(initialUrl);

        setData(deepLinkData);
      }
    };

    if (!data) {
      getInitialUrl();
    }
  }, []);

  return (
    <NavigationContainer
      linking={LinkingConfiguration}
      theme={colorScheme === "dark" ? DarkTheme : DefaultTheme}
    >
      <BottomNavigation />
    </NavigationContainer>
  );
}
