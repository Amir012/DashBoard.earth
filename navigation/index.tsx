import React, { useEffect, useRef, useState } from "react";
import { AppState, ColorSchemeName, View, StyleSheet } from "react-native";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import {
  CardStyleInterpolators,
  createStackNavigator,
  TransitionPresets,
} from "@react-navigation/stack";
import { analytics } from "services/analytics";
import { PhotoUploadScreen } from "screens/PhotoUploadScreen";
import SignUpScreen from "screens/Auth/SignUp";
import SignInScreen from "screens/Auth/SignIn";
import ForgotPasswordScreen from "screens/Auth/ForgotPassword";
import SendEmailScreen from "screens/Auth/sendEmail";
import WebViewScreen from "screens/WebViewScreen";
import ActionScreen from "screens/ActionScreen";
import AppUpdateScreen from "screens/OnboardingScreens/AppUpdateScreen";
import GreatJobOverlay from "screens/defaultScreen/GreatJobOverlay";
import MoreInfoActionDetail from "screens/ActionScreen/components/MoreInfoActionDetail";
import DetailPhotoUpload from "screens/ActionScreen/components/DetailPhotoUpload";
import RegisterYourTree from "screens/ActionScreen/components/RegisterYourTree";
import GetEmailScreen from "screens/Auth/GetEmailScreen";
import { OnboardingFirstScreen } from "screens/OnboardingScreens";
import * as Linking from "expo-linking";
import { useSegment } from "hooks/useSegment";
import BottomTabNavigator from "./tabs";
import LinkingConfiguration from "./LinkingConfiguration";
import { MainNavigation } from "./MainNavigator";
import ProgramCongrats from "screens/Paths/ProgramCongrats";
import WelcomeScreen from "screens/Auth/WelcomeScreen";
import OnboardingLetsGo from "screens/OnboardingScreens/onboardingLetsGo";
import OnboardingWelcome from "screens/OnboardingScreens/OnboardingGetStarted";
import OnboardingScreenFirst from "screens/OnboardingScreens/OnboardingScreenFirst";
import OnboardingScreenSecond from "screens/OnboardingScreens/OnboardingScreenSecond";
import FormDownload from "screens/Profile/FormDownload";
import LeaderActionScreen from "screens/ProgramLeader/LeaderActionScreen";
import GardenRegisterScreen from "screens/ActionScreen/YardTreeFlow/GardenRegisterScreen";
import CommitCareScreen from "screens/ActionScreen/YardTreeFlow/CommitCareScreen";
import RegisterSuccessScreen from "screens/ActionScreen/components/SuccessScreen";
import YardRightTree from "screens/ActionScreen/YardTreeFlow/YardRightTree";
import YardAvailableTrees from "screens/ActionScreen/YardTreeFlow/YardAvailableTress";
import UpdateUserLocation from "screens/PhotoUploadScreen/UpdateUserLocation";
import ResubmitScreen from "screens/PhotoUploadScreen/ResubmitScreen";
import ActionLocationNeededScreen from "screens/PhotoUploadScreen/ActionLocationNeededScreen";
import PhotoUploadSuccessScreen from "screens/PhotoUploadScreen/PhotoUploadSuccessScreen";
import FormActionScreen from "screens/FormActionScreen";
import NiceJobCongrats from "screens/defaultScreen/NiceJobQuantitative";
import NiceJobModal from "screens/defaultScreen/niceJobModal";
import PhotoLocationUpdate from "screens/PhotoUploadScreen/PhotoLocationUpdate";
import DeleteConfirmationScreen from "screens/Profile/AccountDeletion/ConfirmationScreen";
import DefaultCongratsScreen from "screens/defaultScreen/defaultCongratsScreen";
import NetworkErrorScreen from "screens/defaultScreen/NetworkErrorScreen";
import CompostLogScreen from "screens/ImpactScreens/CompostLogScreen";
import PledgeScreen from "screens/PledgeScreen/PledgeScreen";
import OnboardingCityScreen from "screens/OnboardingScreens/OnboardingCityScreen";
import LAThankYouScreen from "screens/OnboardingScreens/LAThankyouScreen";
import PathOnboarding from "screens/Paths/PathOnboarding";
import HomeScren from "screens/HomeScreen/Homescreen";
import ProgramLeaderActionScreen from "screens/ProgramLeader/ProgramLeaderActionScreen";
import PledgeShareScreen from "screens/PledgeScreen/PledgeShareScreen";
import PathPreviewScreen from "screens/Paths/PathPreviewScreen";
import AppAutoUpdateScreen from "screens/OnboardingScreens/AppAutoUpdateScreen";
import SignUpSocialScreen from "screens/Auth/SignUpSocialScreen";
import { ProgramsDetail } from "screens/ProgramsDetailView";
import YardCongratsScreen from "screens/ActionScreen/YardTreeFlow/YardCongratsScreen";
import AnonymousLogin from "screens/Auth/AnonymousLogin";
import { AppsFlyer } from "constants/AppsFlyer";
import UserInterests from "screens/Auth/UserInterests";
import NeighborhoodScreen from "screens/userSettingScreen/Neighboorhood";
import BetaWelcomeScreen from "screens/Beta/welcome";
import Fork from "screens/Beta/Fork";
import YesForkScreen_1 from "screens/Beta/YesButtonFork/Fork1";
import YesForkScreen_2 from "screens/Beta/YesButtonFork/Fork2";
import YesForkScreen_3 from "screens/Beta/YesButtonFork/Fork3";
import BetaSocialSignUp from "screens/Beta/BetaSocialSIgnUpScreen";
import SignUpBeta from "screens/Beta/SignUpBeta";
import CompostBottomTabNavigator from "./Compost/CompostIndex";
import CompostSignInScreen from "screens/Beta/BetaSignIn";
import { storageService } from "services/storage";
import { callBranchWithoutVariable } from "utils/Branch";
import SproutsHeader from "components/SproutsHeader";
import MenuIconHeader from "components/MenuIconHeader";
import CompostHeader from "components/CompostHeader";
import Colors from "constants/Colors";
import IndividualPartner from "screens/Partners/IndividualPartner";

const Stack = createStackNavigator();
const androidWriteKey = "EakT1zQn6Oz2PfaWa04q6ag2qhIy0sAx";
const iosWriteKey = "xPnNRGz1HPwQGfGM3RP9Rpe7RO4GEnQU";

const RootNavigator = () => {
  const { Segment } = useSegment();
  useEffect(() => {
    // Segment.initialize({
    //   androidWriteKey,
    //   iosWriteKey,
    // });
    AppState.addEventListener("change", handleChange);
    return () => {
      AppState.removeEventListener("change", handleChange);
    };
  }, []);

  let state = useRef(AppState.currentState);
  useEffect(() => {
    handleChange(state?.current);
  }, [AppState]);

  const handleChange = (newState: any) => {
    (async () => {
      const userId: any = await storageService.getUserId();
      if (newState === "active") {
        Segment?.cio?.track(userId, { name: "session_started" });
        analytics.track("session_started");
        const eventName = "af_session_started";
        const eventValues = {};
        AppsFlyer(eventName, eventValues);
        callBranchWithoutVariable("session_started");
      } else if (newState === "background") {
        Segment?.cio?.track(userId, { name: "session_ended" });
        analytics.track("session_ended");
      }
    })();
  };

  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: true,
        cardOverlayEnabled: true,
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      <Stack.Screen
        name="AppAutoUpdateScreen"
        component={AppAutoUpdateScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Loading"
        component={MainNavigation}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="NiceJob"
        component={NiceJobCongrats}
        options={() => ({
          headerShown: false,
        })}
      />
      <Stack.Screen
        name="NiceJobModal"
        component={NiceJobModal}
        options={() => ({
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        })}
      />
      <Stack.Screen
        name="GreatJobOverlay"
        component={GreatJobOverlay}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OnboardingCityScreen"
        component={OnboardingCityScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="LAThankYouScreen"
        component={LAThankYouScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="YardCongratsScreen"
        component={YardCongratsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="NeighborhoodScreen"
        component={NeighborhoodScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="FormActionScreen"
        component={FormActionScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="SignIn"
        component={SignInScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="RegisterYourTree"
        component={RegisterYourTree}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="RegisterSuccessScreen"
        component={RegisterSuccessScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PhotoUploadSuccessScreen"
        component={PhotoUploadSuccessScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="GardenRegisterScreen"
        component={GardenRegisterScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PhotoUpload"
        component={PhotoUploadScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PhotoLocationUpdate"
        component={PhotoLocationUpdate}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="UpdateUserLocation"
        component={UpdateUserLocation}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ActionLocationNeededScreen"
        component={ActionLocationNeededScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ResubmitScreen"
        component={ResubmitScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="SendEmail"
        component={SendEmailScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignUpSocialScreen"
        component={SignUpSocialScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="AnonymousLogin"
        component={AnonymousLogin}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="BetaWelcomeScreen"
        component={BetaWelcomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Fork"
        component={Fork}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="YesForkScreen_1"
        component={YesForkScreen_1}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignUpBeta"
        component={SignUpBeta}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="YesForkScreen_2"
        component={YesForkScreen_2}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="YesForkScreen_3"
        component={YesForkScreen_3}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="BetaSocialSignUp"
        component={BetaSocialSignUp}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostSignInScreen"
        component={CompostSignInScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="DeleteConfirmationScreen"
        component={DeleteConfirmationScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="IndividualPartner"
        component={IndividualPartner}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PathPreview"
        component={PathPreviewScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="FormDownload"
        component={FormDownload}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Root"
        component={BottomTabNavigator}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostRoot"
        component={CompostBottomTabNavigator}
        options={{
          headerBackground: () => <View style={styles.headerBackground} />,
          headerShadowVisible: false,
          headerTitleContainerStyle: styles.headerTitle,
          gestureEnabled: false,
          headerLeft: () => null,
          headerRight: () => null,
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTitle: () => (
            <CompostHeader
              leftAction={<MenuIconHeader />}
              rightAction={<SproutsHeader />}
            />
          ),
        }}
      />
      <Stack.Screen
        name="PledgeShareScreen"
        component={PledgeShareScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Onboarding1"
        component={OnboardingFirstScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="NetworkErrorScreen"
        component={NetworkErrorScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="MoreInfoActionDetail"
        component={MoreInfoActionDetail}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="DetailPhotoUpload"
        component={DetailPhotoUpload}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="DefaultCongratsScreen"
        component={DefaultCongratsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="TreeActionScreen"
        component={ActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostLogScreen"
        component={CompostLogScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUpScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="GetEmailScreen"
        component={GetEmailScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="WelcomeScreen"
        component={WelcomeScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="UserInterests"
        component={UserInterests}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="PathOnboarding"
        component={PathOnboarding}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="HomeScreen"
        component={HomeScren}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="GetStarted"
        component={OnboardingWelcome}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="ProgramsDetail"
        component={ProgramsDetail}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ActionScreenNew"
        component={ActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OnboardingScreenFirst"
        component={OnboardingScreenFirst}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="OnboardingScreenSecond"
        component={OnboardingScreenSecond}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      <Stack.Screen
        name="OnboardingLetsGo"
        component={OnboardingLetsGo}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PledgeScreen"
        component={PledgeScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="ProgramCongrats"
        component={ProgramCongrats}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="LeaderActionScreen"
        component={LeaderActionScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="CommitCareScreen"
        component={CommitCareScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ProgramLeaderActionScreen"
        component={ProgramLeaderActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="YardRightTree"
        component={YardRightTree}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="YardAvailableTrees"
        component={YardAvailableTrees}
        options={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        }}
      />
      <Stack.Screen
        name="AppUpdateScreen"
        component={AppUpdateScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="WebView"
        component={WebViewScreen}
        options={{
          headerShown: false,
          // headerBackTitleVisible: false,
          // headerTintColor: Colors.mainlyGreen,
          // headerStyle: {
          //   backgroundColor: Colors.lightGreen,
          // },
          // title: "",
        }}
      />
    </Stack.Navigator>
  );
};

const Navigation = ({ colorScheme }: { colorScheme: ColorSchemeName }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const getInitalUrl = async () => {
      const initalUrl = await Linking.getInitialURL();
      if (initalUrl) setData(Linking.parse(initalUrl));
    };
    Linking.addEventListener("url", () => null);
    if (!data) {
      getInitalUrl();
    }

    return () => {
      Linking.removeEventListener("url", () => null);
    };
  }, []);

  return (
    <NavigationContainer
      linking={LinkingConfiguration}
      theme={colorScheme === "dark" ? DarkTheme : DefaultTheme}
    >
      <RootNavigator />
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  headerBackground: { flex: 1, backgroundColor: "#fff" },
  headerTitle: {
    width: "100%",
    backgroundColor: "#fff",
  },
});

export default Navigation;
