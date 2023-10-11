import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  BackHandler,
  Platform,
  Linking,
  Alert,
} from "react-native";
import { styles } from "./styles";
import Modal from "react-native-modal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { default as ProgressImage } from "react-native-image-progress";
import Button from "components/Button";
import {
  CREATE_USER_LOCATION,
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_NAME,
  GET_TRACK_TYPES,
  GET_USER_TRACKS,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import {
  useApolloClient,
  useLazyQuery,
  useMutation,
  useQuery,
} from "@apollo/client";
import Swiper from "react-native-swiper";
import global from "../../services/global";
import {
  ADD_USER_TO_PROGRAM,
  Climate_Action,
  GET_ALL_ACTIONS,
  GET_ALL_DEFAULT_ACTIONS,
  GET_Climate_Impact_Image,
  GET_Impact_Images,
  GET_PROGRAM_TRACKS,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_JOINED_TRACKS,
  GET_USER_LOCATION,
} from "modules/Program";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
  LoggedInUserEmail,
  organizationJoin,
  partnerTrackAvaiable,
  UserSavedLocationWithBound,
  afterAuthDataState,
  composttrack,
} from "services/state";
import * as Notifications from "expo-notifications";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { LanguageTranslation } from "utils/LanguageData";
import { Image, ScrollView } from "native-base";
import TreeListComponent from "./TreeListComponent";
import Colors from "constants/Colors";
import {
  branchLinkFollowed,
  branchLinkFollowedForCustomerIO,
} from "screens/Auth/component/AnalyticsFunction";
import { ACCESS_TOKEN, storageService } from "services/storage";
import { CURRENT_USER_DISPLAY_NAME, IS_LOGGED_IN } from "modules/Auth";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import moment from "moment";
import {
  CioLogLevel,
  CustomerIO,
  CustomerioConfig,
  CustomerIOEnv,
  Region,
} from "customerio-reactnative";
import Constants from "expo-constants";
import LogRocket from "@logrocket/react-native";
import DefaultUserModal from "components/DefaultUserModal";
import LogoutModal from "components/LogoutModal";
import LogoutCompostModal from "components/CompostSwapModal";
import { ActivityIndicator } from "react-native-paper";
import { useDelayedMountHook } from "utils/hooks";
interface Props {
  navigation: any;
  route: any;
}
const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setCompostTrackData = useSetRecoilState(composttrack);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const [notificationModal, setNotificationModal] = useState(false);
  const [CompostSwapModal, setCompostSwapModal] = useState(false);
  const [CompostSwapModal2, setCompostSwapModal2] = useState(false);
  const IsPartnerTrackAvaiable = useRecoilValue<any>(partnerTrackAvaiable);
  const IsOrganizationJoin = useRecoilValue(organizationJoin);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  const [AfterAuthActionNavigation, setAfterAuthActionNavigation] =
    useState(false);
  const [trackExist, setTrackExist] = useState(false);
  const [filterdstatus, setfilterdstatus] = useState([]);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const [impactImageData, setImpactImageData] = useState([]);
  const swiperRef = useRef(null);
  const resetList = useResetRecoilState(LoggedInUserId);
  const client = useApolloClient();
  const authData = useRecoilValue(afterAuthDataState);
  const setAuthData = useSetRecoilState(afterAuthDataState);
  const [anonymousDeepLink, setAnonymousDeepLink] = useState(false);
  const [anonymousUser, setanonymousUser] = useState<any>();
  const [neighboorhoodName, setNeighboorhoodName] = useState<any>();

  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);

  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);
  const handleLogout = useCallback(async () => {
    AsyncStorage.removeItem("pagination");
    AsyncStorage.removeItem("ADDRESS");
    storageService.removeUserId();
    AsyncStorage.removeItem(ACCESS_TOKEN).then(() => {
      client.writeQuery({
        query: IS_LOGGED_IN,
        data: {
          isLoggedIn: false,
        },
      });
      client.resetStore();
      resetList();
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    });
  }, []);
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [])
  );
  const { data: userData, loading: userDataLLoading } = useQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  useEffect(() => {
    next();
  }, []);

  const next = () => {
    if (!!swiperRef) {
      swiperRef?.current?.scrollBy(1);
    }
  };

  const { data: allActionList, loading: allActionLoading } = useQuery(
    GET_ALL_ACTIONS,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );
  const [
    getClimateAction,
    { data: climateActions, loading: climateActionLoading },
  ] = useLazyQuery(Climate_Action, {
    fetchPolicy: "no-cache",
  });
  const { data: allDefaultActionList } = useQuery(GET_ALL_DEFAULT_ACTIONS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "no-cache",
  });
  const [
    getClimateInterest,
    { data: climateImpactData },
  ] = useLazyQuery(GET_Climate_Impact_Image, {
    fetchPolicy: "no-cache",
  });
  const [
    getImpactImage,
    { data: impactInspirationData },
  ] = useLazyQuery(GET_Impact_Images, {
    fetchPolicy: "no-cache",
  });

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  const [userLanguage] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });

  const { data: trackTypeData, loading: trackTypeLoading } = useQuery(
    GET_TRACK_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );
  const { data: objectTypeData, loading: objectTypeLoading } = useQuery(
    GET_OBJECT_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: "network-only",
    }
  );

  const [getUserTrack, { data: userTracksData, error: userTracksError }] =
    useLazyQuery(GET_USER_TRACKS, {
      fetchPolicy: "network-only",
    });

  const [trackName, { data: trackNameData, error: TrackNameError }] =
    useLazyQuery(GET_TRACK_NAME, {
      fetchPolicy: "network-only",
    });

  const [
    getProgramsList,
    { data: programTrackData },
  ] = useLazyQuery(GET_PROGRAM_TRACKS, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (userData) {
      let climate_interset =
        userData?.getCurrentUser?.userSetting?.user?.userCharacteristic
          ?.climateInterest;
      if (climate_interset?.length > 0) {
        getClimateInterest({
          variables: {
            climateInterest: [climate_interset[0]],
          },
        });
        getClimateAction({
          variables: {
            userId: loggedInUserId,
            climateInterest: [climate_interset[0]],
          },
        });
      } else {
        getImpactImage({
          variables: {
            dataTags: "homepage-impact",
          },
        });
      }
    }
  }, [userData]);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        handleLogout();
      }
    })();
  }, [objectTypeData]);

  useEffect(() => {
    if (climateImpactData?.impacts?.nodes?.length <= 0) {
      getImpactImage({
        variables: {
          dataTags: "homepage-impact",
        },
      });
    }
  }, [climateImpactData]);

  useEffect(() => {
    if (climateImpactData || impactInspirationData) {
      let impactData = impactInspirationData || climateImpactData;
      let impact = impactData?.impacts?.nodes?.filter((item: any) =>
        item?.dataTags?.some(
          (tag: any) => tag?.toLowerCase() === selectedLanguage
        )
      );
      if (impact?.length <= 0) {
        getImpactImage({
          variables: {
            dataTags: "homepage-impact",
          },
        });
      }
      setImpactImageData([...impact]);
    }
  }, [climateImpactData, impactInspirationData]);

  useEffect(() => {
    getEventResult(allActionList?.trackActions?.nodes);
  }, [allActionList]);

  const [actionList, setActionList] = useState<any>([]);

  const getEventResult = (trackActions: any) => {
    let eventArray: any = [];
    let actionsArray: any = [];
    if (trackActions?.length > 0) {
      trackActions.map((item: any) => {
        if (item?.action?.dataTags?.length > 0) {
          const itemValue = item?.action?.dataTags?.find(
            (dataTag: any) => dataTag === "event-action"
          );
          if (itemValue) {
            const currentDate = moment().format("YYYY/MM/DD");
            const endDateEvent = moment(item?.action?.endDate).format(
              "YYYY/MM/DD"
            );
            if (currentDate <= endDateEvent) {
              eventArray.push({ ...item, tag: "event" });
            } else {
              actionsArray.push({ ...item, tag: "action" });
            }
          } else {
            actionsArray.push({ ...item });
          }
        } else {
          actionsArray.push({ ...item });
        }
      });
      setActionList([...eventArray, ...actionsArray]);
    } else {
      setActionList(trackActions);
    }
  };

  const getClimateActionsList = (climateList: any) => {
    let array: any = [];
    if (climateActions?.trackActions?.nodes?.length > 0) {
      climateList?.trackActions?.nodes?.map((item: any) => {
        if (item?.action?.userActions?.nodes?.length > 0) {
          item?.action?.userActions?.nodes?.filter((data: any) => {
            if (data?.complete === false) {
              if (array?.length < 4) {
                array.push(item);
              }
            } else if (data?.complete === true) {
              array.pop(item);
            }
          });
        } else {
          if (array?.length < 4) {
            array.push(item);
          }
        }
      });
    }
    return array;
  };

  const getActionsList = (actionsList: any) => {
    let array: any = [];
    if (actionsList?.length > 0) {
      actionsList?.map((item: any) => {
        if (item?.action?.userActions?.nodes?.length > 0) {
          item?.action?.userActions?.nodes?.filter((data: any) => {
            if (data?.complete === false) {
              array.push(item);
            } else if (data?.complete === true) {
              array.pop(item);
            }
          });
        } else {
          array.push(item);
        }
      });
    }
    return array;
  };

  useEffect(() => {
    if (
      (actionList && !allActionLoading) ||
      (climateActions && !climateActionLoading)
    ) {
      if (!climateActionLoading && !allActionLoading) {
        setfilterdstatus([]);
        let climateArray = getClimateActionsList(climateActions);
        let array = getActionsList(actionList);
        if (array?.length > 0) {
          climateArray?.splice(0, 0, array[0]);
        }
        setfilterdstatus([...climateArray]);
      }
    }
  }, [actionList, climateActions, climateActionLoading]);

  useEffect(() => {
    (async () => {
      setUserID(loggedInUserId);
      const neighboorhood_name = await AsyncStorage.getItem(
        "neighbourhood_name"
      );
      if (userData?.getCurrentUser?.userSetting?.neighbourhood) {
        setNeighboorhoodName(
          userData?.getCurrentUser?.userSetting?.neighbourhood
        );
      } else {
        setNeighboorhoodName(neighboorhood_name);
      }
      const selectedLanguage = await AsyncStorage.getItem("Language");
      if (selectedLanguage) {
        setSelectedLanguage(selectedLanguage);
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
    })();
  }, [userData]);

  useEffect(() => {
    if (trackTypeData && !trackTypeLoading) {
      var careData = trackTypeData?.trackTypes?.nodes?.find(
        (item: any) => item?.ref === "CARE"
      );
      setTrackTypeData(careData);
    }
  }, [trackTypeData, trackTypeLoading]);

  useEffect(() => {
    if (objectTypeData && !objectTypeLoading) {
      var objectData = objectTypeData?.objectTypes?.nodes;
      setObjectTypeData(objectData);
    }
  }, [objectTypeData, objectTypeLoading]);

  React.useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeData?.userLocationTypes?.nodes);
    }
  }, [locationTypeData, locationTypeLoading]);

  React.useEffect(() => {
    if (locationTypeData && userData) {
      if (
        userData?.getCurrentUser?.userSetting?.user?.userLocations?.nodes
          ?.length <= 0
      ) {
        let typeId = locationTypeData?.userLocationTypes?.nodes?.find(
          (locationType: any) => locationType?.name === "home"
        );
        (async () => {
          if (typeId) {
            let neighborhoodLocation: any = await AsyncStorage.getItem(
              "neighborhoodLocation"
            );
            neighborhoodLocation = JSON.parse(neighborhoodLocation);
            await createUserLocation({
              variables: {
                location: {
                  type: "Point",
                  coordinates: [
                    neighborhoodLocation?.lat,
                    neighborhoodLocation?.lng,
                  ],
                },
                userId: loggedInUserId,
                name: typeId?.name,
                typeId: typeId?.id,
              },
            });
          }
        })();
      }
    }
  }, [locationTypeData, userData]);

  useEffect(() => {
    if (!locationLoading && locationData) {
      const location = {
        type: "Point",
        coordinates: [
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[0],
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[1],
        ],
      };
      setLocation(location);
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      }
    }
  }, [locationData, locationLoading]);

  const getBranchLink = (link: string) => {
    if (link?.indexOf("dashboard-earth://") > -1) {
      setPreviousScreen(link);
      Linking.openURL(link);
      return;
    }
    parseDeepLink(link);
  };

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
        }
      })
      .catch((err) => console.error(err));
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

  useEffect(() => {
    if (ParamsList) {
      if (
        global.pathLinkFollowedForCustomerIO === true &&
        ParamsList["+clicked_branch_link"] === true &&
        global?.pathLinkFollowed === true
      ) {
        global.pathLinkFollowedForCustomerIO = false;
        if (ParamsList?.link) {
          getBranchLink(ParamsList?.link);
        }
        branchLinkFollowedForCustomerIO(
          ParamsList,
          loggedInUserId,
          loggedInUserEmail,
          Segment
        );
      }
    }
  }, []);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        if (loggedInUserId && !global?.pathLinkFollowed) {
          global.pathLinkFollowed = true;
          if (
            ParamsList?.trackId ||
            ParamsList?.actionId ||
            ParamsList?.link ||
            ParamsList?.orgHomePage
          ) {
            branchLinkFollowed(ParamsList);
            branchLinkFollowedForCustomerIO(
              ParamsList,
              loggedInUserId,
              loggedInUserEmail,
              Segment
            );
          }
        }
        let trackIdIS = ParamsList?.trackId;
        if (ParamsList?.trackId || ParamsList?.orgHomePage) {
          if (ParamsList?.trackId) {
            getProgramsList({
              variables: {
                userId: loggedInUserId,
                location: {
                  type: "Point",
                  coordinates: userSavedLocationWithBound?.userSettings
                    ?.nodes[0]?.location?.geojson?.coordinates || [0, 0],
                },
              },
            });
          }
          await getUserTrack({ variables: { userId: loggedInUserId } });
          await trackName({ variables: { trackId: trackIdIS } });
        }
      })();
    }
  }, [ParamsList]);

  const deepLinkPathPreview = (trackName: any) => {
    analytics.track("path_preview_from_deep_link", {
      track_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "path_preview_from_deep_link",
      data: {
        track_name: trackName,
      },
    });
  };

  const deepLinkActionScreen = (trackName: any) => {
    analytics.track("action_from_deep_link", {
      track_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "action_from_deep_link",
      data: {
        track_name: trackName,
      },
    });
  };

  const unavialablePathAnalytic = (trackName: any) => {
    analytics.track("unavailable_path_message_from_deep_link", {
      track_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "unavailable_path_message_from_deep_link",
      data: {
        track_name: trackName,
      },
    });
  };

  const onboardingToPathAnalytic = (trackName: any) => {
    if (global.onBoardingFlow === true) {
      global.onBoardingFlow = false;
      analytics.track("onboarding_from_deep_link", {
        track_name: trackName,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "onboarding_from_deep_link",
        data: {
          track_name: trackName,
        },
      });
    }
  };

  const deepLinkToPathDetail = (trackName: any) => {
    analytics.track("path_detail_from_deep_link", {
      track_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "path_detail_from_deep_link",
      data: {
        track_name: trackName,
      },
    });
  };
  const scrollRef = useRef();
  useScrollToTop(scrollRef);

  useFocusEffect(
    React.useCallback(() => {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [])
  );

  useEffect(() => {
    const customerData = new CustomerioConfig();
    customerData.logLevel = CioLogLevel.debug;
    customerData.enableInApp = true;
    customerData.autoTrackPushEvents = true;

    // In-app messages are optional and disabled by default
    // To enable in-app messages, set enableInApp to true
    const prod =
      Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
        "https://api.dbe.la/graphql" ||
      Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
        ? true
        : false;
    const env = new CustomerIOEnv();
    env.siteId = prod ? "01e91161697458b438a4" : "e8cfabc7aa17cee5d32e";
    env.apiKey = prod ? "c1848adad406f59e911b" : "5d40d47bcddf573c336d";
    env.region = Region.US;

    CustomerIO.initialize(env, customerData);
  }, []);

  // we need to delay requesting push permission a bit
  // otherwise it will freeze the screen transition
  useDelayedMountHook(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      if (global.onBoardingNotification) {
        if (userInfo === "defaultUser" && userInfo) {
          return;
        } else {
          if (Platform.OS === "android") {
            let permission = await Notifications.getPermissionsAsync();
            if (permission.status !== "granted") {
              // This will be meaningless until this issue is fixed by Expo team
              // But we can leave it as it is because it will be fixed eventually/hopefully.
              // https://github.com/expo/expo/issues/19735
              permission = await Notifications.requestPermissionsAsync();
            }
            if (permission.status !== "granted") {
              setNotificationModal(true);
            } else {
              pushDeviceToken(permission);
            }
          } else {
            notificationPrompt();
          }
        }
      }
    })();
  });

  useEffect(() => {
    AsyncStorage.setItem("COMPOST_MVP_LOGIN", "false");
  }, [])

  useEffect(() => {
    (async () => {
      if (!global.onBoardingNotification) {
        if (userData && !userDataLLoading) {
          LogRocket.identify(loggedInUserId, {
            name: userData?.getCurrentUser?.userSetting?.firstName,
            email: loggedInUserEmail,
          });
        }
      }
    })();
  }, [userData]);

  useEffect(() => {
    (async () => {
      let permission = await Notifications?.getPermissionsAsync();
      let asyncPermission = await AsyncStorage.getItem(
        "notification_permission"
      );
      if (permission?.status === "granted" && asyncPermission !== "granted") {
        await AsyncStorage.setItem(
          "notification_permission",
          permission?.status
        );
        pushDeviceToken(permission);
      }
    })();
  }, []);

  const notificationPrompt = async () => {
    let permission: any;
    global.onBoardingNotification = false;
    try {
      permission = await Notifications?.requestPermissionsAsync();
      if (permission?.status !== "granted") {
        await AsyncStorage.setItem(
          "notification_permission",
          permission?.status
        );
      }
      pushDeviceToken(permission);
    } catch (error) {}
  };

  const pushDeviceToken = async (permission: any) => {
    let token: any = "";
    let platform: any = Platform.OS;
    if (permission?.status === "granted") {
      analytics.track("notification_settings", {
        notifications_settings: "yes",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "notification_settings",
        data: {
          notifications_settings: "yes",
        },
      });

      analytics.getPeople().set({ notifications_settings: "yes" });
      Segment?.cio?.identify(loggedInUserId, {
        notifications_settings: "yes",
        email: loggedInUserEmail,
      });
    } else if (permission?.status === "denied") {
      analytics.track("notification_settings", {
        notifications_settings: "no",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "notification_settings",
        data: {
          notifications_settings: "no",
        },
      });

      analytics.getPeople().set({ notifications_settings: "no" });
      Segment?.cio?.identify(loggedInUserId, {
        notifications_setting: "no",
        email: loggedInUserEmail,
      });
    }

    if (!__DEV__) {
      try {
        token = (await Notifications?.getDevicePushTokenAsync()).data;
        if (token) {
          if (permission?.status === "granted") {
            CustomerIO.identify(loggedInUserEmail, {});
            CustomerIO.registerDeviceToken(token);
            Segment?.cio?.identify(loggedInUserId, {
              push_token: token || "",
              email: loggedInUserEmail,
            });
            analytics.getPeople().set({ push_token: token || "" });
            if (token !== "") {
              Segment?.cio?.addDevice(loggedInUserId, token, platform, {
                primary: true,
              });
            }
          } else if (permission?.status === "denied") {
            Segment?.cio?.identify(loggedInUserId, {
              push_token: token || "",
              email: loggedInUserEmail,
            });
            analytics.getPeople().set({ push_token: token || "" });
          }
        }
      } catch (error) {}
    }
  };

  const handleActionNavigation = () => {
    const TrackactionIdData = allDefaultActionList?.trackActions?.nodes?.find(
      (item: any) => item?.actionId == ParamsList?.actionId
    );
    if (TrackactionIdData) {
      global.navigation_tap = "HomeScreen";
      deepLinkActionScreen(TrackactionIdData?.track?.name);
      navigation.navigate("ActionScreen", {
        trackTitle: TrackactionIdData?.track?.name,
        id: ParamsList?.actionId,
        trackId: TrackactionIdData?.trackId,
        dataTags: trackNameData?.track?.dataTags,
        deepLinkData: "",
      });
      SetBranchDeepLink(true);
      return;
    }
  };

  useEffect(() => {
    if (hasBranchDeepLinkValue === false && global.deepLinkFollow === false) {
      if (ParamsList?.orgHomePage && ParamsList?.trackId && userTracksData) {
        const trackIdExist = userTracksData?.userTracks?.nodes?.find(
          (item: any) => item?.trackId == ParamsList?.trackId
        );
        if (trackIdExist) {
          if (ParamsList?.actionId) {
            handleActionNavigation();
          } else {
            deepLinkToPathDetail(trackIdExist?.track?.name);
            global.navigation_tap = "HomeScreen";
            navigation.replace("Root", {
              screen: "Me",
              params: {
                screen: "ProgramsDetail",
                params: {
                  trackId: trackIdExist?.trackId,
                  ownerId: trackIdExist?.ownerId,
                  trackItem: "",
                },
              },
            });
            SetBranchDeepLink(true);
          }
        } else if (!trackIdExist) {
          global.navigation_tap = "LocalPartners";
          navigation.navigate("LocalPartners", { ParamsList });
        }
        onboardingToPathAnalytic(trackNameData?.track?.name);
        return;
      } else if (ParamsList?.orgHomePage && TrackNameError) {
        global.navigation_tap = "LocalPartners";
        navigation.navigate("LocalPartners", { ParamsList });
      } else if (
        !IsOrganizationJoin &&
        IsPartnerTrackAvaiable &&
        programTrackData?.tracks?.nodes?.length > 0 &&
        userTracksData &&
        trackNameData
      ) {
        if (ParamsList?.trackId) {
          let trackIdIS = ParamsList?.trackId;
          const trackIdExist = userTracksData?.userTracks?.nodes?.find(
            (item: any) => item?.trackId == trackIdIS
          );
          const tracksId = programTrackData?.tracks?.nodes?.find(
            (item: any) => item?.id == trackIdIS
          );
          onboardingToPathAnalytic(trackNameData?.track?.name);
          if (!tracksId) {
            if (ParamsList?.actionId && allDefaultActionList) {
              handleActionNavigation();
            } else {
              unavialablePathAnalytic(trackNameData?.track?.name);
              setTrackExist(true);
              return;
            }
          } else if (userTracksData && trackNameData) {
            if (trackIdExist) {
              if (ParamsList?.actionId && allDefaultActionList) {
                handleActionNavigation();
              } else {
                deepLinkToPathDetail(trackIdExist?.track?.name);
                global.navigation_tap = "HomeScreen";
                navigation.replace("Root", {
                  screen: "Me",
                  params: {
                    screen: "ProgramsDetail",
                    params: {
                      trackId: trackIdExist?.trackId,
                      ownerId: trackIdExist?.ownerId,
                      trackItem: "",
                    },
                  },
                });
                SetBranchDeepLink(true);
              }
            } else if (tracksId) {
              if (ParamsList?.actionId && allDefaultActionList) {
                handleActionNavigation();
              } else {
                deepLinkPathPreview(tracksId?.name);
                navigation.replace("Root", {
                  screen: "Me",
                  params: {
                    screen: "PathDiscoverScreen",
                    params: {
                      switchTab: true,
                    },
                  },
                });
              }
            }
          }
        }
      } else if (
        allDefaultActionList &&
        !ParamsList?.trackId &&
        ParamsList?.actionId
      ) {
        const TrackactionIdData =
          allDefaultActionList?.trackActions?.nodes?.find(
            (item: any) => item?.actionId == ParamsList?.actionId
          );
        if (TrackactionIdData) {
          global.navigation_tap = "HomeScreen";
          deepLinkActionScreen(TrackactionIdData?.track?.name);
          navigation.navigate("ActionScreen", {
            trackTitle: TrackactionIdData?.track?.name,
            id: ParamsList?.actionId,
            trackId: TrackactionIdData?.trackId,
            dataTags: TrackactionIdData?.track?.dataTags,
            deepLinkData: "",
          });
          SetBranchDeepLink(true);
        } else if (!TrackactionIdData) {
          setTrackExist(true);
          return;
        }
      }
    }
  }, [
    userTracksData,
    trackNameData,
    programTrackData,
    userTracksError,
    TrackNameError,
    allDefaultActionList,
  ]);

  useEffect(() => {
    if (authData?.screenName === "HomeScreen") {
      (async () => {
        const userInfo = await AsyncStorage.getItem("USER_INFO");
        if (!userInfo && authData) {
          if (
            authData?.screenName === "HomeScreen" &&
            filterdstatus?.length > 0
          ) {
            global.navigation_tap = authData?.screenName;
            let actionNotAtHome = false;
            filterdstatus?.map((item: any) => {
              if (item?.action?.id === authData?.actionId) {
                setAfterAuthActionNavigation(true);
                actionNotAtHome = true;
              }
            });
            if (!actionNotAtHome) {
              setTrackExist(true);
            }
            setAuthData(null);
          }
        }
      })();
    }
  }, [filterdstatus]);
  useEffect(() => {
    handleNavigation();
  }, []);
  const { data: compostTrack, loading: compostTrachLoading } = useQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      variables: {
        userId: loggedInUserId,
        datatag: ["compost-mvp"],
      },
      fetchPolicy: "no-cache",
    }
  );
  useEffect(() => {
    if (compostTrack) {
      setCompostTrackData(compostTrack);
    }
  }, [!compostTrachLoading]);
  const HomeCompost = () => {
    setCompostSwapModal2(false);
    if (compostTrack?.tracks?.nodes?.length > 0) {
      const idExist = compostTrack?.userTracks?.nodes.find(
        (item: any) => compostTrack?.tracks?.nodes[0]?.id === item?.trackId
      );
      if (idExist) {
        AsyncStorage.setItem("COMPOST_MVP_LOGIN", "true");
        navigation.reset({
          index: 0,
          routes: [{ name: "CompostRoot" }],
        });
      } else {
        navigation.navigate("BetaWelcomeScreen");
      }
    }
  };
  const handleNavigation = useCallback(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      if (!userInfo && authData) {
        if (
          authData?.screenName === "ActionFirstScreen" ||
          authData?.screenName === "PathDiscoverScreen"
        ) {
          navigation.navigate("ActionFirstScreen");
        } else if (authData?.orgId) {
          navigation.navigate("LocalPartners");
        } else if (authData?.screenName === "MyDashboard") {
          navigation.navigate("MyDashboard");
        }
      }
    })();
  }, [authData]);

  const Close = () => {
    setNotificationModal(false);
    setAnonymousDeepLink(false);
    SetBranchDeepLink(true);
  };

  return (
    <View style={styles.morePathMain}>
      <View style={{ marginTop: "8%" }}>
        <ScrollView
          style={{
            paddingTop: "8%",
          }}
          showsVerticalScrollIndicator={false}
          ref={scrollRef}
        >
          <View style={styles.HomeContainer}>
            <Text style={styles.featured} numberOfLines={1}>
              {neighboorhoodName && !userDataLLoading
                ? LanguageTranslation("HOME_ACTIONS_FOR_YOU", language) ||
                  "Action for you in"
                : "Recommended Actions"}
            </Text>
            {neighboorhoodName ? (
              <Text style={styles.seeall}>{neighboorhoodName}</Text>
            ) : null}
          </View>
          <TreeListComponent
            home={true}
            allActionLoading={allActionLoading || climateActionLoading}
            tracksList={filterdstatus}
            navigation={navigation}
            screen={"HomeScreen"}
            afterAuthActionNavigation={AfterAuthActionNavigation}
          />
          {compostTrachLoading ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator
                color={Colors.boldGreenGround}
                style={{ paddingTop: 15 }}
              />
            </View>
          ) : (
            <View style={styles.Compost_card_container}>
              <Image
                source={require("../../assets/images/SignUp.gif")}
                resizeMode={"contain"}
                style={styles.compost_gif}
              />
              <Text style={styles.compost_heading}>
                {LanguageTranslation("HOME_CORE_APP_JOIN_MVP_HEADER", language)}
              </Text>
              <Text style={styles.compost_heading_2}>
                {LanguageTranslation(
                  "HOME_CORE_APP_JOIN_MVP_SUBHEADER",
                  language
                )}
              </Text>
              <Text style={styles.compost_heading_3}>
                {LanguageTranslation("HOME_CORE_APP_JOIN_MVP_PRIZE", language)}
              </Text>
              <TouchableOpacity
                style={styles.compost_button}
                onPress={() => {
                  setCompostSwapModal(true);
                }}
              >
                <Text style={styles.compost_text}>
                  {LanguageTranslation("HOME_CORE_APP_JOIN_MVP_CTA", language)}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>
      <DefaultUserModal
        navigation={navigation}
        hide={() => Close()}
        isVisible={anonymousDeepLink}
      />
      <Modal isVisible={trackExist}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {LanguageTranslation(
              "HOME_ACTION_NOT_AVAILABLE_LOCATION",
              language
            )}
          </Text>
          <Button
            label={LanguageTranslation(
              "HOME_ACTION_NOT_AVAILABLE_LOCATION_BUTTON",
              language
            )}
            style={styles.modalBtn}
            onPress={() => setTrackExist(false)}
          />
        </View>
      </Modal>
      <LogoutModal
        navigation={navigation}
        hide={() => Close()}
        allow={() => notificationPrompt()}
        isVisible={notificationModal}
        homeScreen={true}
        setNotificationModal={setNotificationModal}
      />
      <LogoutCompostModal
        navigation={navigation}
        hide={() => setCompostSwapModal(false)}
        allow={() => {
          setCompostSwapModal(false);
          setTimeout(() => {
            setCompostSwapModal2(true);
          }, 500);
        }}
        title={"SWITCH_TO_MVP_POPUP_HEADER"}
        text={"SWITCH_TO_MVP_POPUP_BODY"}
        Cancel={"SWITCH_TO_MVP_POPUP_CANCEL"}
        Continue={"SWITCH_TO_MVP_POPUP_CONTINUE"}
        isVisible={CompostSwapModal}
        FirstModal={true}
        setCompostSwapModal={setCompostSwapModal}
      />
      <LogoutCompostModal
        navigation={navigation}
        hide={() => setCompostSwapModal2(false)}
        isVisible={CompostSwapModal2}
        allow={() => {
          HomeCompost();
        }}
        FirstModal={false}
        setCompostSwapModal={setCompostSwapModal2}
      />
    </View>
  );
};
export default HomeScreen;
