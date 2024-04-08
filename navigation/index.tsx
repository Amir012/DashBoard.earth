import React, { useEffect, useState } from "react";
import { AppState, AppStateStatus, ColorSchemeName } from "react-native";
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
import { analyticsService } from "services/analytics";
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
import * as Linking from "expo-linking";
import BottomTabNavigator from "./tabs";
import LinkingConfiguration from "./LinkingConfiguration";
import MainNavigation from "./MainNavigator";
import ProgramCongrats from "screens/Paths/ProgramCongrats";
import WelcomeScreen from "screens/Auth/WelcomeScreen";
import OnboardingLetsGo from "screens/OnboardingScreens/Old/onboardingLetsGo";
import OnboardingWelcome from "screens/OnboardingScreens/Old/OnboardingGetStarted";
import OnboardingScreenFirst from "screens/OnboardingScreens/Old/OnboardingScreenFirst";
import OnboardingScreenSecond from "screens/OnboardingScreens/Old/OnboardingScreenSecond";
import FormDownload from "screens/Profile/FormDownload";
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
import OnboardingCityScreen from "screens/OnboardingScreens/Old/OnboardingCityScreen";
import LAThankYouScreen from "screens/OnboardingScreens/Old/LAThankyouScreen";
import PledgeShareScreen from "screens/PledgeScreen/PledgeShareScreen";
import PathPreviewScreen from "screens/Paths/PathPreviewScreen";
import AppAutoUpdateScreen from "screens/OnboardingScreens/Old/AppAutoUpdateScreen";
import SignUpSocialScreen from "screens/Auth/SignUpSocialScreen";
import { ProgramsDetail } from "screens/ProgramsDetailView";
import YardCongratsScreen from "screens/ActionScreen/YardTreeFlow/YardCongratsScreen";
import AnonymousLogin from "screens/Auth/AnonymousLogin";
import { AppsFlyer } from "constants/AppsFlyer";
import UserInterests from "screens/Auth/UserInterests";
import NeighborhoodScreen from "screens/userSettingScreen/Neighboorhood";
import BetaWelcomeScreen from "screens/Tracking/welcome";
import BetaSocialSignUp from "screens/Tracking/BetaSocialSIgnUpScreen";
import SignUpBeta from "screens/Tracking/SignUpBeta";
import TrackingBottomTabNavigator from "./Tracking/TrackingBottomTabNavigator";
import CompostSignInScreen from "screens/Tracking/BetaSignIn";
import { storageService } from "services/storage";
import IndividualPartner from "screens/Partners/IndividualPartner";
import Learn from "screens/Tracking/Learn/Learn";
import DashboardNavigator from "./tabs/dashboard";
import ActionCompleted from "../screens/Action/ActionCompleted";
import { OnboardingSecondScreen } from "screens/OnboardingScreens/OnboardingSecondScreen";
import { OnboardingThirdScreen } from "screens/OnboardingScreens/OnboardingThirdScreen";
import { OnboardingForthScreen } from "screens/OnboardingScreens/OnboardingForthScreen";
import { OnboardingFirstScreen } from "screens/OnboardingScreens/OnboardingFirstScreen";
import throttle from "lodash.throttle";
import ImageUploadScreen from "../screens/EWaste/ImageUploadScreen";
import EWasteActionScreen from "screens/EWaste/EWasteActionScreen";
import FullScreenMap from "screens/EWaste/components/MapScreen";
import CompostOnboardingForkScreen from "screens/OnboardingScreens/CompostOnboardingForkScreen";
import CompostOnboardingNo1Screen from "screens/OnboardingScreens/CompostOnboardingNo1Screen";
import CompostOnboardingYes2Screen from "screens/OnboardingScreens/CompostOnboardingYes2Screen";
import CompostOnboardingYes1Screen from "screens/OnboardingScreens/CompostOnboardingYes1Screen";
import CompostOnboardingNo2Screen from "screens/OnboardingScreens/CompostOnboardingNo2Screen";
import CompostOnboardingNo3Screen from "screens/OnboardingScreens/CompostOnboardingNo3Screen";
import { OnboardingFifthScreen } from "screens/OnboardingScreens/OnboardingFifthScreen";
import EWasteOnboardingForkScreen from "screens/OnboardingScreens/EWasteOnboardingForkScreen";
import EWasteOnboardingNoScreen from "screens/OnboardingScreens/EWasteOnboardingNoScreen";
import EWasteOnboardingYesScreen from "screens/OnboardingScreens/EWasteOnboardingYesScreen";
import WebViewEWaste from "screens/EWaste/components/WebView";
import EWasteMapScreen from "screens/EWaste/EWasteMapScreen";
import { remoteConfigService } from "services/remoteConfig";
import OhmOnboarding1Screen from "screens/OhmConnected/Onboarding/OhmOnboarding1Screen";
import OhmOnboarding2Screen from "screens/OhmConnected/Onboarding/OhmOnboarding2Screen";
import OhmOnboarding3Screen from "screens/OhmConnected/Onboarding/OhmOnboarding3Screen";
import OhmConnectStepsScreen from "screens/OhmConnected/OhmConnectStepsScreen";
import OhmConnectWebviewScreen from "screens/OhmConnected/OhmConnectWebviewScreen";
import OhmImageUploadScreen from "screens/OhmConnected/OhmImageUploadScreen";
import PlantBasedOnboarding from "screens/PlantBased/Onboarding/PlantBasedOnboarding1Screen";
import YesPlantBasedScreen from "screens/PlantBased/Onboarding/YesPlantBasedScreen";
import NoPlantBasedScreen from "screens/PlantBased/Onboarding/NoPlantBasedScreen";
import TransitOnBoarding from "screens/TransitAction/TransitOnboarding";
import PartnerWebView from "screens/PartnerWebView/Partner";
import ExploreWebView from "screens/ExploreWebView/ExploreWebView";

const Stack = createStackNavigator();

const RootNavigator = () => {
  const secondExperiment = remoteConfigService.getString("SPLASHSCREEN");

  const latestAppState = React.useRef(AppState.currentState);

  const throtteledStateHandler = throttle(
    async (nextAppState: AppStateStatus) => {
      if (latestAppState.current === nextAppState) {
        return;
      }

      const userId: any = await storageService.getUserId();

      if (latestAppState.current == "background" && nextAppState === "active") {
        analyticsService.track({ event: "session_started", userId });

        const eventName = "af_session_started";
        const eventValues = {};
        AppsFlyer(eventName, eventValues);
      } else if (
        latestAppState.current.match(/inactive|active/) &&
        nextAppState === "background"
      ) {
        analyticsService.track({ event: "session_ended", userId });
      }

      latestAppState.current = nextAppState;
    },
    800
  );

  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      "change",
      throtteledStateHandler
    );

    return () => {
      appStateSubscription.remove();
    };
  }, []);
  useEffect(() => {
    let firsttime = true;
    if (firsttime) {
      firsttime = false;
      handleAppOpen();
    }
  }, []);
  const handleAppOpen = async () => {
    const userId: any = await storageService.getUserId();
    analyticsService.track({ event: "session_started", userId });
    analyticsService.track({ event: "app_open", userId });
  };
  return (
    <Stack.Navigator
      initialRouteName="AppAutoUpdateScreen"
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
          cardStyleInterpolator: CardStyleInterpolators.forNoAnimation,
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
        name="OnboardingScreen1"
        component={OnboardingFirstScreen}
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
        name="SignUpBeta"
        component={SignUpBeta}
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
        name="TrackingRoot"
        component={TrackingBottomTabNavigator}
        options={{
          headerShown: false,
          gestureEnabled: false,
          animationEnabled: false,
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
        name="Onboarding2"
        component={OnboardingSecondScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding3"
        component={OnboardingThirdScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding4"
        component={OnboardingForthScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding5"
        component={OnboardingFifthScreen}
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
        name="ImageUploadScreen"
        component={ImageUploadScreen}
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
        name="EWasteActionScreen"
        component={EWasteActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="FullScreenMap"
        component={FullScreenMap}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Learn"
        component={Learn}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PartnerWebView"
        component={PartnerWebView}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ExploreWebView"
        component={ExploreWebView}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="WebViewEWaste"
        component={WebViewEWaste}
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
        name="CommitCareScreen"
        component={CommitCareScreen}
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
        }}
      />
      <Stack.Screen
        name="ExploreActionScreen"
        component={ActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ExplorePathScreen"
        component={PathPreviewScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="PartnerDetailScreen"
        component={IndividualPartner}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="UserProfile"
        component={DashboardNavigator}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="ActionCompleted"
        component={ActionCompleted}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostOnboardingForkScreen"
        component={CompostOnboardingForkScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostOnboardingNo1Screen"
        component={CompostOnboardingNo1Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostOnboardingNo2Screen"
        component={CompostOnboardingNo2Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostOnboardingNo3Screen"
        component={CompostOnboardingNo3Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostOnboardingYes1Screen"
        component={CompostOnboardingYes1Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="CompostOnboardingYes2Screen"
        component={CompostOnboardingYes2Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EWasteOnboardingForkScreen"
        component={EWasteOnboardingForkScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EWasteOnboardingNoScreen"
        component={EWasteOnboardingNoScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EWasteOnboardingYesScreen"
        component={EWasteOnboardingYesScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="EWasteMapScreen"
        component={EWasteMapScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OhmOnboarding1Screen"
        component={OhmOnboarding1Screen}
        options={{
          headerShown: false,
        }}
      />
       <Stack.Screen
        name="TransitOnBoarding"
        component={TransitOnBoarding}
        options={{
          headerShown: false,
        }}
      />
      
      <Stack.Screen
        name="PlantBasedOnboarding"
        component={PlantBasedOnboarding}
        options={{
          headerShown: false,
        }}
      />
            <Stack.Screen
        name="NoPlantBasedScreen"
        component={NoPlantBasedScreen}
        options={{
          headerShown: false,
        }}
      />
            <Stack.Screen
        name="YesPlantBasedScreen"
        component={YesPlantBasedScreen}
        options={{
          headerShown: false,
        }}
      />
      
      <Stack.Screen
        name="OhmOnboarding2Screen"
        component={OhmOnboarding2Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OhmOnboarding3Screen"
        component={OhmOnboarding3Screen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OhmConnectStepsScreen"
        component={OhmConnectStepsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OhmConnectWebviewScreen"
        component={OhmConnectWebviewScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OhmImageUploadScreen"
        component={OhmImageUploadScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

const Navigation = ({ colorScheme }: { colorScheme: ColorSchemeName }) => {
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
      <RootNavigator />
    </NavigationContainer>
  );
};

export default Navigation;
