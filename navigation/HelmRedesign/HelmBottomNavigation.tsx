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
import { ColorSchemeName, StyleSheet, View } from "react-native";

import { DiscoverScreenTab } from "screens/HelmRedesign/DiscoverScreenTab";
import { HomeScreen } from "screens/HelmRedesign/Home/HomeScreen";
import { PartnersScreenTab } from "screens/HelmRedesign/PartnersScreenTab";
import { ProfileScreenTab } from "screens/HelmRedesign/ProfileScreenTab";
import { ScreenWrapper } from "screens/HelmRedesign/ScreenWrapper";
import TrackPlus from "../../assets/svg/TrackPlus.svg";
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

function PartnersScreen({
  navigation,
  route,
}: BottomTabScreenProps<RootTabParamList, "Partners">) {
  return (
    <ScreenWrapper style={styles.webViewWrapper}>
      <PartnersScreenTab navigation={navigation} route={route} />
    </ScreenWrapper>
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
          tabBarItemStyle: { height: 70 },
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

const styles = StyleSheet.create({
  webViewWrapper: {
    paddingTop: 0,
    paddingBottom: 0,
  },
});
