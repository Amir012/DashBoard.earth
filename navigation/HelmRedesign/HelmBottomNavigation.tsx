import { useEffect, useState } from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import * as Linking from "expo-linking";
import { ColorSchemeName, View } from "react-native";
import { useRecoilValue } from "recoil";

import { DiscoverScreenTab } from "screens/HelmRedesign/DiscoverScreenTab";
import { HomeScreenTab } from "screens/HelmRedesign/HomeScreenTab";
import { PartnersScreenTab } from "screens/HelmRedesign/PartnersScreenTab";
import { ProfileScreenTab } from "screens/HelmRedesign/ProfileScreenTab";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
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

function BottomNavigation() {
  const language = useRecoilValue(LanguageData);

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
          tabBarLabel: LanguageTranslation("NAVBAR_HOME", language) || "Home",
          title: "",
          tabBarIcon: ({ focused }) => <HomeVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Partners"
        component={PartnersScreen}
        options={{
          tabBarLabel:
            LanguageTranslation("NAVBAR_PARTNERS", language) || "Partners",
          title: "",
          tabBarIcon: ({ focused }) => <PartnersVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Track"
        component={HomeScreen}
        options={{
          tabBarLabel: "",
          tabBarAccessibilityLabel:
            LanguageTranslation("NAVBAR_TRACK", language) || "Track",
          tabBarIcon: () => <TrackPlus />,
        }}
      />
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{
          tabBarLabel:
            LanguageTranslation("NAVBAR_DISCOVER", language) || "Discover",
          title: "",
          tabBarIcon: ({ focused }) => <DiscoverVector focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel:
            LanguageTranslation("NAVBAR_PROFILE", language) || "Profile",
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
