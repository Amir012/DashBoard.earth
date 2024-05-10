import { useEffect, useState } from "react";

import {
  BottomTabScreenProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import * as Linking from "expo-linking";
import { ColorSchemeName, StyleSheet } from "react-native";

import { DiscoverScreen } from "screens/HelmRedesign/Discover/DiscoverScreen";
import { HomeScreen } from "screens/HelmRedesign/Home/HomeScreen";
import { PartnersScreen } from "screens/HelmRedesign/Partners/PartnersScreen";
import { ProfileScreen } from "screens/HelmRedesign/Profile/ProfileScreen";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import { PlusVector } from "screens/HelmRedesign/images/PlusVector";
import LinkingConfiguration from "../LinkingConfiguration";
import { DiscoverVector } from "./images/DiscoverVector";
import { HomeVector } from "./images/HomeVector";
import { PartnersVector } from "./images/PartnersVector";
import { ProfileVector } from "./images/ProfileVector";
import { RootTabParamList } from "./types";

const Tab = createBottomTabNavigator<RootTabParamList>();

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
}: BottomTabScreenProps<RootTabParamList, "Partners">) {
  return (
    <ScreenWrapper style={styles.webView}>
      <PartnersScreen navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

function DiscoverTab({
  navigation,
  route,
}: BottomTabScreenProps<RootTabParamList, "Discover">) {
  return (
    <ScreenWrapper style={styles.webView}>
      <DiscoverScreen navigation={navigation} route={route} />
    </ScreenWrapper>
  );
}

function ProfileTab({
  navigation,
  route,
}: BottomTabScreenProps<RootTabParamList, "Profile">) {
  return (
    <ScreenWrapper style={styles.whiteBackground}>
      <ProfileScreen navigation={navigation} route={route} />
    </ScreenWrapper>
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
        name="Home"
        component={HomeTab}
        options={{
          tabBarLabel: homeLabel,
          title: "",
          header: () => null,
          tabBarIcon: ({ focused }) => <HomeVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Partners"
        component={PartnersTab}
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
          tabBarIcon: () => <PlusVector />,
          tabBarItemStyle: { height: 70 },
        }}
      />
      <Tab.Screen
        name="Discover"
        component={DiscoverTab}
        options={{
          tabBarLabel: discoverLabel,
          title: "",
          tabBarIcon: ({ focused }) => <DiscoverVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileTab}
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
