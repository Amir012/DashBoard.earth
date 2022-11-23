import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef, useState } from "react";
import { useApolloClient, useLazyQuery, useQuery } from "@apollo/client";
import { Platform, AppState, Linking } from "react-native";
import { ACCESS_TOKEN } from "services/storage";
import * as Clipboard from "expo-clipboard";
import { useRecoilValue, useSetRecoilState } from "recoil";
import BottomTabNavigator from "./tabs";
import * as Updates from "expo-updates";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserSavedLocationWithBound,
} from "../services/state";
import Branch from "../utils/Branch";
import { VERSION_CHECK } from "modules/Auth";
import { analytics } from "services/analytics";
import {
  GET_ACTIONS,
  GET_ORGANISATION_ACTIONS,
  GET_ORGANIZATION,
  CREATE_MEMBERSHIP_MUTATION,
  GET_LANGUAGE_VARIABLES,
  GET_USER_TRACKS,
} from "modules/Actions";
import Screen from "../components/Screen";
import Constants from "expo-constants";
import CompareVersion from "utils/VersionCheck";
import { useMutation } from "@apollo/client";
import { ActivityIndicator } from "react-native-paper";
import OnboardingWelcome from "screens/OnboardingScreens/OnboardingGetStarted";
import PathOnboarding from "screens/Paths/PathOnboarding";
import WelcomeScreen from "screens/Auth/WelcomeScreen";
import { GET_PROGRAM_TRACK_ACTIONS, GET_USER_LOCATION } from "modules/Program";
import Colors from "constants/Colors";
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const MainNavigation = ({ navigation }) => {
  const appState = useRef(AppState.currentState);
  const [appStateVisible, setAppStateVisible] = useState(appState.current);
  const client = useApolloClient();
  const [isLoggedIn, setLoggedIn] = useState(null);
  const [isAddress, setAddress] = useState(null);
  const [isUpdate, setUpdate] = useState(false);
  const [loadings, setLoading] = useState(false);
  const [signUpUser, setSignUpUser] = useState("");
  const [loadingsLangugaeData, setLoadingsLangugaeData] = useState(false);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserId = useSetRecoilState(LoggedInUserId);

  const setBranchParams = useSetRecoilState(BranchParamsList);
  const ParamsList = useRecoilValue(BranchParamsList);
  const setLanguageData = useSetRecoilState(LanguageData);
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);

  const { data, error, loading } = useQuery(VERSION_CHECK, {
    fetchPolicy: "network-only",
  });

  const [userTracks, { data: userTracksData, loading: TrackDataLoading }] =
    useLazyQuery(GET_USER_TRACKS, {
      fetchPolicy: "network-only",
    });

  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });
  
  useEffect(() => {
    if(AppState.currentState === 'active'){
      checkAppUpdates();
    }
    else{AppState.addEventListener("change", (nextAppState) => {
      if(nextAppState === 'active'){
        checkAppUpdates();
      }
    });}
  },[]);

  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  React.useEffect(() => {
    if (
      lastNotificationResponse &&
      lastNotificationResponse?.notification
    ) {
      if(lastNotificationResponse?.notification?.request?.trigger?.remoteMessage?.data?.trackId){
        (async () => {
          let ParamsList:any;
          if(lastNotificationResponse?.notification?.request?.trigger?.remoteMessage?.data?.actionId){
            ParamsList = {
              trackId: lastNotificationResponse?.notification?.request?.trigger?.remoteMessage?.data?.trackId,
              actionId: lastNotificationResponse?.notification?.request?.trigger?.remoteMessage?.data?.actionId
            };
          }else{
            ParamsList = {
              trackId: lastNotificationResponse?.notification?.request?.trigger?.remoteMessage?.data?.trackId
            };
          }
          setBranchParams(ParamsList);
          SetBranchDeepLink(false);
        })();
      }
    }
  }, [lastNotificationResponse]);

  useEffect(() => {
    (async () => {
      if(!ParamsList?.trackId){
        const ParamsList = await Branch.getLatestReferringParams();
        setBranchParams(ParamsList);
        if (!ParamsList) {
          const branchUrl = await Clipboard.getStringAsync();
          if (branchUrl.includes("branch.io")) {
            const response = await fetch(
              `https://api2.branch.io/v1/url?url=${branchUrl}&branch_key=key_live_ad7AnrH3Y90rNGVaviWH2nnbyqgLNvZH`
            );
            const userId: any = await AsyncStorage.getItem("USER_ID");
            const { data } = await response.json();
            if (data?.orgId) {
              createMembership({
                variables: { actorId: userId, entityId: data?.orgId },
                refetchQueries: [GET_ORGANIZATION],
              }).then((res) => {
                if (
                  res?.data?.createMembership?.membership?.entity?.displayName
                ) {
                  analytics.people_union({
                    $org_memberships:
                      res?.data?.createMembership?.membership?.entity
                        ?.displayName,
                  });
                }
              });
            }
            setBranchParams(data);
          }
        }
      }
    })();
  });

  useEffect(() => {
    (async () => {
      const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
      const userId: any = await AsyncStorage.getItem("USER_ID");
      const address: any = await AsyncStorage.getItem("ADDRESS");
      const selectedLanguage = await AsyncStorage.getItem("Language");
      const signUp: any = await AsyncStorage.getItem("SignUp");
      await getUserLocation({ variables: { userId } });
      userTracks({ variables: { userId } });
      setSignUpUser(signUp);
      if (selectedLanguage) {
        setLoadingsLangugaeData(true);
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
      setUserId(userId);
      setAddress(address);
      setLoggedIn(token);
      const ParamsList = await Branch.getLatestReferringParams();
      setBranchParams(ParamsList);
      if (ParamsList?.data?.orgId || ParamsList?.orgId) {
        setLoading(true);
        await createMembership({
          variables: {
            actorId: userId,
            entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
          },
          refetchQueries: [
            GET_ORGANIZATION,
            GET_ACTIONS,
            GET_PROGRAM_TRACK_ACTIONS,
            GET_ORGANISATION_ACTIONS,
          ],
        }).then((res) => {
          if (res?.data?.createMembership?.membership?.entity?.displayName) {
            analytics.people_union({
              $org_memberships:
                res?.data?.createMembership?.membership?.entity?.displayName,
            });
          }
        });
      }
      setLoading(false);
    })();
  }, [client]);

  useEffect(() => {
    if (languageData && !languageLoading) {
      if(AppState.currentState === 'active'){
        checkAppUpdates();
      }
      setLoadingsLangugaeData(false);
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

  useEffect(() => {
    if (locationData && !locationLoading) {
      setUserSavedLocationWithBound(locationData);
    }
  }, [locationData, locationLoading]);

  const checkAppUpdates = async () => {
    if (!__DEV__) {
      try {
        const { isAvailable } = await Updates.checkForUpdateAsync();
        if (isAvailable) {
          navigation.navigate("AppAutoUpdateScreen");
        }
      } catch (error) {
          navigation.navigate("AppAutoUpdateScreen");
      }
    }
  };

  useEffect(() => {
    if (data) {
      setUserEmail(
        data?.getCurrentUser?.userSetting?.user?.emailsByOwnerId?.nodes[0]
          ?.email
      );
      (async () => {
        let appJSONVersion = Constants?.manifest2?.extra?.expoClient?.version;
        let isoVersion = data?.appConstants?.nodes?.find(
          (version) => version?.name === "ios-version"
        );
        var androidVersion = data?.appConstants?.nodes?.find(
          (version) => version?.name === "android-version"
        );
        if (Platform.OS === "ios") {
          setUpdate(
            CompareVersion(
              appJSONVersion,
              isoVersion?.value?.version?.replace(/[^\d.-]/g, "")
            )
          );
        } else {
          setUpdate(
            CompareVersion(
              appJSONVersion,
              androidVersion?.value?.version?.replace(/[^\d.-]/g, "")
            )
          );
        }
      })();
    }
  }, [data, loading]);

  const navigteFunction = () => {
    if (isUpdate) {
      navigation.replace("AppUpdateScreen");
    }
  };

  const navigteToSignUp = () => {
    navigation.navigate("SignUp", { alreadyAccount: true });
  };

  if (loadings || loadingsLangugaeData || TrackDataLoading || locationLoading) {
    return (
      <Screen style={{ backgroundColor: Colors.waterGreen }}>
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      {isLoggedIn ? (
        <>
          {isUpdate ? (
            navigteFunction()
          ) : (
            <>
              {isAddress === "true" ? (
                <>
                  {userTracksData?.userTracks?.nodes?.length <= 0 ? (
                    <PathOnboarding {...{ navigation }} />
                  ) : (
                    <BottomTabNavigator {...{ navigation }} />
                  )}
                </>
              ) : (
                <WelcomeScreen {...{ navigation }} />
              )}
            </>
          )}
        </>
      ) : (
        <>
          {isUpdate ? (
            navigteFunction()
          ) : (
            <>
              {signUpUser === "true" ? (
                navigteToSignUp()
              ) : (
                <OnboardingWelcome {...{ navigation }} />
              )}
            </>
          )}
        </>
      )}
    </Screen>
  );
};
