import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { useApolloClient, useLazyQuery, useQuery } from "@apollo/client";
import { Platform, AppState, Linking } from "react-native";
import { ACCESS_TOKEN, storageService } from "services/storage";
import { useRecoilValue, useSetRecoilState } from "recoil";
import BottomTabNavigator from "./tabs";
import { CustomerIO, InAppMessageEventType } from "customerio-reactnative";
import * as Updates from "expo-updates";
import {
  actionDetailOpen,
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  partnerTrackAvaiable,
  SelectedLanguageString,
  UserSavedLocationWithBound,
} from "../services/state";
import global from "../services/global";
import Branch from "../utils/Branch";
import { GET_EMAIL, VERSION_CHECK } from "modules/Auth";
import { analytics } from "services/analytics";
import {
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
import {
  AVAILABLE_PATH,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_LOCATION,
} from "modules/Program";
import Colors from "constants/Colors";
import * as Notifications from "expo-notifications";
import {
  branchLinkFollowed,
  branchLinkFollowedForCustomerIO,
} from "screens/Auth/component/AnalyticsFunction";
import { useSegment } from "hooks/useSegment";
import AnonymousLogin from "screens/Auth/AnonymousLogin";
import { callBranchWithoutVariable } from "screens/ActionScreen/components/ActionsRefactorFunctions";
import storage from "utils/keyValueStorage";
import { async } from "@firebase/util";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const MainNavigation = ({ navigation }) => {
  const client = useApolloClient();
  const [isLoggedIn, setLoggedIn] = useState(null);
  const [isUpdate, setUpdate] = useState(false);
  const [loadings, setLoading] = useState(true);
  const [compostLogin, setCompostLogin] = useState("false");
  const [availAbleTrackLoading, setAvailAbleTrackLoading] = useState(false);
  const [signUpUser, setSignUpUser] = useState("");
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const [loadingsLangugaeData, setLoadingsLangugaeData] = useState(false);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const selectedLanguageString = useSetRecoilState(SelectedLanguageString);
  const setBranchParams = useSetRecoilState(BranchParamsList);
  const getBranchParams = useRecoilValue(BranchParamsList);
  const setLanguageData = useSetRecoilState(LanguageData);
  const [compostDeepLink, setCompostDeepLink] = useState(false);
  const { Segment } = useSegment();
  const setUserSavedLocationWithBound = useSetRecoilState(
    UserSavedLocationWithBound
  );
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);

  const { data, error, loading } = useQuery(VERSION_CHECK, {
    fetchPolicy: "network-only",
  });

  const { data: userEmail } = useQuery(GET_EMAIL, {
    fetchPolicy: "network-only",
  });

  const [userTracks, { data: userTracksData, loading: TrackDataLoading }] =
    useLazyQuery(GET_USER_TRACKS, {
      fetchPolicy: "network-only",
    });
const [getCompostTrack, { data: compostTrack, loading: compostTrachLoading }] = useLazyQuery(GET_USER_JOINED_AND_COMPOST_TRACK, {
  fetchPolicy: "no-cache",
});
  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });
  const checkAppUpdates = async () => {
    if (!__DEV__) {
      try {
        const { isAvailable } = await Updates.checkForUpdateAsync();
        if (isAvailable) {
          navigation.navigate("AppAutoUpdateScreen");
        }
      } catch (error) {}
    }
  };

  const [
    availablePath,
    { data: availAblePartnerTrack, error: errorPartnerTrack },
  ] = useLazyQuery(AVAILABLE_PATH, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (AppState.currentState === "active") {
      checkAppUpdates();
    }
    AppState.addEventListener("change", (nextAppState) => {
      checkAppUpdates();
    });
  });

  useEffect(() => {
    Notifications.addNotificationResponseReceivedListener(
      ({ notification }) => {
        if (Platform.OS === "android") {
          setActionDetailOpen(false);
          setPreviousScreen(
            notification?.request?.trigger?.remoteMessage?.data?.link
          );
          Linking.openURL(
            notification?.request?.trigger?.remoteMessage?.data?.link
          );
        } else {
          setActionDetailOpen(false);
          setPreviousScreen(
            notification?.request?.trigger?.payload?.CIO?.push?.link
          );
          Linking.openURL(
            notification?.request?.trigger?.payload?.CIO?.push?.link
          );
        }
      }
    );
  });
  useEffect(() => {
    if (compostDeepLink === true && languageData) {
      setLanguageData(languageData);
      Linking.openURL("dashboard-earth://compost_mvp/BetaWelcomeScreen");
    }
  }, [compostDeepLink, languageData]);
  useEffect(() => {
    CustomerIO.inAppMessaging().registerEventsListener((event) => {
      switch (event.eventType) {
        case InAppMessageEventType.messageShown:
          // handle message shown
          setActionDetailOpen(false);
          break;
        case InAppMessageEventType.messageDismissed:
          // handle message dismissed
          break;
        case InAppMessageEventType.errorWithMessage:
          // handle message error
          break;
        case InAppMessageEventType.messageActionTaken:
          if (event?.actionValue !== "gist://close") {
            setPreviousScreen(event?.actionValue);
            getBranchLink(event?.actionValue);
          }
          // event.actionValue => The type of action that triggered the event.
          // event.actionName => The name of the action specified when building the in-app message.
          // handle message action
          break;
      }
    });
  }, []);

  const getBranchLink = (link: string) => {
      if(link?.indexOf("dashboard-earth://compost_mvp")>-1) {
        if (compostTrack?.tracks?.nodes?.length > 0) {
          const idExist = compostTrack?.userTracks?.nodes.find(
            (item: any) => compostTrack?.tracks?.nodes[0]?.id === item?.trackId
          );
          if (idExist) {
            storageService.setCompostMVP("true");
            Linking.openURL(link);
          }else {
            navigation.navigate("BetaWelcomeScreen");
          }
        }
        return
      }
      else if (link?.indexOf("dashboard-earth://") > -1) {
        setPreviousScreen(link);
        Linking.openURL(link);
        return;
      }
    parseDeepLink(link);
  };

  const setPreviousScreen = (link: string) => {
    if (link?.indexOf("dashboard-earth://home") > -1) {
      global.navigation_tap = "HomeScreen";
      global.previous_screen = "home_tab";
    } else if (link?.indexOf("dashboard-earth://actions") > -1) {
      global.navigation_tap = "ActionFirstScreen";
      global.previous_screen = "action_tab";
    }
  };
  const getCompostTrackFunction=(userId:any)=>{
    getCompostTrack({
      variables: {
        userId: userId,
        datatag: ["compost-mvp"],
      },
    });
  }
  const parseDeepLink = async (link: string) => {
    const branch_key =
      Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ??
      Constants?.manifest?.extra?.branchApiKey;
    const options = { method: "GET", headers: { accept: "application/json" } };
    fetch(
      `https://api2.branch.io/v1/url?url=${link}&branch_key=${branch_key}`,
      options
    )
      .then((response) => response.json())
      .then((response) => {
        if (response?.data?.link) {
          setPreviousScreen(response?.data?.link);
          Linking.openURL(response?.data?.link);
        } else {
          setBranchParams(response?.data);
        }
      })
      .catch((err) => console.error(err));
  };

  useEffect(()=>{
    (async()=>{
      if(compostTrack?.tracks?.nodes?.length > 0 && languageData){
        let ParamsList: any = await Branch.getLatestReferringParams();
        if (ParamsList?.link) {
          const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
          if (token) {
            getBranchLink(ParamsList?.link);
          }
        }
      }
    })();
  },[compostTrack, languageData])

  const lastNotificationResponse: any =
    Notifications.useLastNotificationResponse();
  useEffect(() => {
    (async () => {
      const token: any = await AsyncStorage.getItem(ACCESS_TOKEN);
      setLoggedIn(token);

      const userId: any = await storageService.getUserId();
      const compostMVPLogin:any=await storageService.getCompostMVP();
      setCompostLogin(compostMVPLogin);
      const selectedLanguage = await AsyncStorage.getItem("Language");
      const signUp: any = await AsyncStorage.getItem("SignUp");
       getCompostTrackFunction(userId);
      await getUserLocation({ variables: { userId } });
      userTracks({ variables: { userId } });
      setSignUpUser(signUp);

      if (selectedLanguage) {
        setLoadingsLangugaeData(true);
        selectedLanguageString(selectedLanguage);
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      } else {
        setLoadingsLangugaeData(true);
        selectedLanguageString("en-us");
        userLanguage({
          variables: { langCode: "en-us" },
        });
      }
      setUserId(userId);
      let ParamsList: any = await Branch.getLatestReferringParams();
      if (lastNotificationResponse && lastNotificationResponse?.notification) {
        (async () => {
          if (Platform.OS === "android") {
            if (
              lastNotificationResponse?.notification?.request?.trigger
                ?.remoteMessage?.data?.link
            ) {
              setActionDetailOpen(false);
              getBranchLink(
                lastNotificationResponse?.notification?.request?.trigger
                  ?.remoteMessage?.data?.link
              );
            } else if (
              lastNotificationResponse?.notification?.request?.trigger
                ?.remoteMessage?.data?.actionId
            ) {
              ParamsList = {
                trackId:
                  lastNotificationResponse?.notification?.request?.trigger
                    ?.remoteMessage?.data?.trackId,
                actionId:
                  lastNotificationResponse?.notification?.request?.trigger
                    ?.remoteMessage?.data?.actionId,
              };
            } else {
              ParamsList = {
                trackId:
                  lastNotificationResponse?.notification?.request?.trigger
                    ?.remoteMessage?.data?.trackId,
              };
            }
          } else {
            if (
              lastNotificationResponse?.notification?.request?.trigger?.payload
                ?.CIO?.push?.link
            ) {
              getBranchLink(
                lastNotificationResponse?.notification?.request?.trigger
                  ?.payload?.CIO?.push?.link
              );
            } else if (
              lastNotificationResponse?.notification?.request?.trigger?.payload
                ?.actionId
            ) {
              ParamsList = {
                trackId:
                  lastNotificationResponse?.notification?.request?.trigger
                    ?.payload?.trackId,
                actionId:
                  lastNotificationResponse?.notification?.request?.trigger
                    ?.payload?.actionId,
              };
            } else {
              ParamsList = {
                trackId:
                  lastNotificationResponse?.notification?.request?.trigger
                    ?.payload?.trackId,
              };
            }
          }
          SetBranchDeepLink(false);
        })();
      }
      if (ParamsList?.link) {
        if (token && userId) {
          getBranchLink(ParamsList?.link);
        }
        if (!userId) {
          setBranchParams(ParamsList);
          if(ParamsList?.link?.indexOf("dashboard-earth://compost_mvp")>-1) {
            setCompostDeepLink(true)
          }
        }
      } else {
        setBranchParams(ParamsList);
      }
      if (ParamsList?.userObject && global.friend_referer === false) {
        global.friend_referer = true;
        callBranchWithoutVariable("branch_referer", ParamsList?.userObject);
      }
      if (
        !userId &&
        global?.pathLinkFollowed === false &&
        ParamsList["+clicked_branch_link"] === true
      ) {
        global.pathLinkFollowed = true;
        global.pathLinkFollowedForCustomerIO = true;
        branchLinkFollowed(ParamsList);
      }

      if (ParamsList?.data?.orgId || ParamsList?.orgId) {
        setLoading(true);
        await createMembership({
          variables: {
            actorId: userId,
            entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
          },
          refetchQueries: [
            GET_ORGANIZATION,
            GET_PROGRAM_TRACK_ACTIONS,
            GET_ORGANISATION_ACTIONS,
          ],
        }).then((res) => {
          if (res?.data?.createMembership?.membership?.entity?.displayName) {
            analytics
              .getPeople()
              .union("org_memberships", [
                res?.data?.createMembership?.membership?.entity?.displayName,
              ]);
          }
        });
      }
      setLoading(false);
    })();
  }, [client, lastNotificationResponse]);

  useEffect(() => {
    if (languageData && !languageLoading) {
      setLoadingsLangugaeData(false);
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

  useEffect(() => {
    if (locationData && !locationLoading) {
      (async () => {
        setUserSavedLocationWithBound(locationData);
        setAvailAbleTrackLoading(true);
        await availablePath({
          variables: {
            location: {
              type: "Point",
              coordinates: locationData?.userSettings?.nodes[0]?.location
                ?.geojson?.coordinates || [0, 0],
            },
          },
        });
      })();
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    if (availAblePartnerTrack?.tracks?.totalCount > 0) {
      setPartnerTrackAvaiable(true);
      (async () => {
        const params = await Branch.getLatestReferringParams();
        if (params["link"]?.indexOf("dashboard-earth://partners") > -1) {
          getBranchLink(params["link"]);
        }
      })();
      setAvailAbleTrackLoading(false);
    } else {
      setPartnerTrackAvaiable(false);
    }
  }, [availAblePartnerTrack]);

  useEffect(() => {
    if (
      userEmail?.getCurrentUser?.userSetting?.user?.emailsByOwnerId?.nodes[0]
    ) {
      setUserEmail(
        userEmail?.getCurrentUser?.userSetting?.user?.emailsByOwnerId?.nodes[0]
          ?.email
      );
      (async () => {
        const userId: any = await storageService.getUserId();
        let ParamsList: any = await Branch.getLatestReferringParams();
        if (
          userId &&
          global?.pathLinkFollowed === false &&
          ParamsList["+clicked_branch_link"] === true
        ) {
          global.pathLinkFollowedForCustomerIO = false;
          global.pathLinkFollowed = true;
          branchLinkFollowed(ParamsList);
          branchLinkFollowedForCustomerIO(
            ParamsList,
            userId,
            userEmail?.getCurrentUser?.userSetting?.user?.emailsByOwnerId
              ?.nodes[0]?.email,
            Segment
          );
        }
      })();
    }
  }, [userEmail]);

  useEffect(() => {
    if (data) {
      (async () => {
        let appJSONVersion =
          Constants?.manifest2?.extra?.expoClient?.version ||
          Constants?.manifest?.extra?.expoClient?.version;
        let isoVersion = data?.appConstants?.nodes?.find(
          (version) => version?.name === "ios-version"
        );
        var androidVersion = data?.appConstants?.nodes?.find(
          (version) => version?.name === "android-version"
        );
        if (Platform.OS === "ios") {
          // setUpdate(
          //   CompareVersion(
          //     appJSONVersion,
          //     isoVersion?.value?.version?.replace(/[^\d.-]/g, "")
          //   )
          // );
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

  const compostNavigation = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "CompostRoot" }],
    });
  };

  const navigteToSignUp = () => {
    let data = {};
    navigation.navigate("SignUp", { alreadyAccount: true, data: data });
  };

  if (
    loadings ||
    loadingsLangugaeData ||
    availAbleTrackLoading ||
    TrackDataLoading ||
    locationLoading||
    compostTrachLoading
  ) {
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
              {compostLogin === "true" ? (
                compostNavigation()
              ) : (
                <BottomTabNavigator {...{ navigation }} />
              )}
              {/*<WelcomeScreen {...{ navigation }} />*/}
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
                <AnonymousLogin {...{ navigation }} />
              )}
            </>
          )}
        </>
      )}
    </Screen>
  );
};
