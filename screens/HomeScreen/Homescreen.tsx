import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Platform,
  BackHandler,
} from "react-native";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_NAME,
  GET_TRACK_TYPES,
  GET_USER_TRACKS,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { useApolloClient, useLazyQuery, useQuery } from "@apollo/client";
import Swiper from "react-native-swiper";
import global from "../../services/global";
import {
  GET_ALL_ACTIONS,
  GET_GROUPS,
  GET_Impact_Images,
  GET_PROGRAM_TRACKS,
  GET_SINGLE_ACTION_NAME,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from "modules/Program";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
  ProgramJoin,
  LoggedInUserEmail,
  organizationJoin,
  partnerTrackAvaiable,
  UserSavedLocationWithBound,
  deepLinkModal,
} from "services/state";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { LanguageTranslation } from "utils/LanguageData";
import { Image, ScrollView } from "native-base";
import TreeListComponent from "./TreeListComponent";
import TagsComponent from "./TagsComponent";
import Colors from "constants/Colors";
import { branchLinkFollowed } from "screens/Auth/component/AnalyticsFunction";
import { Circle } from "react-native-svg";
import { ACCESS_TOKEN } from "services/storage";
import { IS_LOGGED_IN } from "modules/Auth";
import { jsonEval } from "@firebase/util";
import { useFocusEffect } from "@react-navigation/native";
// import IndividualPartner from '../Partners/IndividualPartner'
const imageswiper = [
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
];
interface Props {
  navigation: any;
  route: any;
}
const HomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const setLanguageData = useSetRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const [programTrackList, setProgramTrackList] = useState([]);
  const [programTrackEntered, setProgramTrackEntered] = useState(false);
  const IsPartnerTrackAvaiable = useRecoilValue<any>(partnerTrackAvaiable);
  const IsOrganizationJoin = useRecoilValue(organizationJoin);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  const setUserID = useSetRecoilState(LoggedInUserId);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const [impactImageData, setImpactImageData] = useState([]);
  const swiperRef = useRef(null);
  const resetList = useResetRecoilState(LoggedInUserId);
  const client = useApolloClient();

  const handleLogout = useCallback(async () => {
    AsyncStorage.removeItem("pagination");
    AsyncStorage.removeItem("ADDRESS");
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
        routes: [{ name: "GetStarted" }],
      });
    });
  }, []);

  const next = () => {
    if (!!swiperRef) {
      swiperRef.current.scrollBy(1);
    }
  };
  const { data: allActionList, loading: allActionLoading } = useQuery(
    GET_ALL_ACTIONS,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  const { data: InsprationImageData, loading: InsperationImageLoading } =
    useQuery(GET_Impact_Images, {
      variables: { dataTags: "homepage-impact" },
      fetchPolicy: "no-cache",
    });

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  const [userLanguage, { data: languageData, loading: languageLoading }] =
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

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        handleLogout();
      }
    })();
  }, [objectTypeData]);

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: "network-only",
    }
  );
  useEffect(() => {
    if (!InsperationImageLoading && InsprationImageData) {
      setImpactImageData(InsprationImageData?.impacts?.nodes);
    }
  }, [InsprationImageData, InsperationImageLoading]);

  useEffect(() => {
    setUserID(loggedInUserId);
    (async () => {
      const selectedLanguage = await AsyncStorage.getItem("Language");
      if (selectedLanguage) {
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
    })();
  }, []);

  useEffect(() => {
    if (languageData && !languageLoading) {
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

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

  const handleNavigationSeeALl = () => {
    navigation.navigate("ActionFirstScreen");
  };

  const onPress = (item: any) => {
    navigation.navigate("ActionFirstScreen", { idValue: item });
    analytics.track("filter_pressed_home_screen", {
      filter_name: item,
      filter_screen: "Home Screen",
    });
    analytics?.getPeople()?.set({
      filter_name: item,
      filter_screen: "Home Screen",
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "filter_pressed_home_screen",
      data: {
        filter_name: item,
        filter_screen: "Home Screen",
      },
    });
    Segment?.cio?.identify(loggedInUserId, {
      filter_name: item,
      filter_screen: "Home Screen",
      email: loggedInUserEmail,
    });
  };

  const [getUserTrack, { data: userTracksData }] = useLazyQuery(
    GET_USER_TRACKS,
    {
      fetchPolicy: "network-only",
    }
  );

  const [trackName, { data: trackNameData }] = useLazyQuery(GET_TRACK_NAME, {
    fetchPolicy: "network-only",
  });

  const { data: programTrackData, loading: programTrackLoading } = useQuery(
    GET_PROGRAM_TRACKS,
    {
      variables: {
        userId: loggedInUserId,
        location: {
          type: "Point",
          coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
            ?.location?.geojson?.coordinates || [0, 0],
        },
      },
      fetchPolicy: "network-only",
    }
  );

  const setProgramTrackListFun = () => {
    let completeData: any = [];
    const trackIds = [
      ...new Set(
        programTrackData?.userTracks?.nodes?.map((item: any) => item?.trackId)
      ),
    ];
    for (let i = 0; i < trackIds?.length; i++) {
      const idExist = programTrackData?.tracks?.nodes.find(
        (item: any) => trackIds[i] === item?.id
      );
      if (idExist) {
        let trackData;
        programTrackData?.tracks?.nodes?.map((item: any) => {
          if (trackIds[i] === item?.id) {
            trackData = item;
          }
        });
        let existData = programTrackData?.tracks?.nodes?.find(
          (item: any) => trackIds[i] === item?.id
        );

        completeData.push({
          track: trackData,
          ...existData,
          userActions: programTrackData?.userActions,
          completedUserActions: programTrackData?.completedUserActions,
        });
      }
    }
    setProgramTrackList([...completeData]);
    setProgramTrackEntered(true);
  };

  useEffect(() => {
    if (programTrackData && !programTrackLoading) {
      setProgramTrackListFun();
    }
  }, [programTrackData, programTrackLoading]);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        if (loggedInUserId && !global?.pathLinkFollowed) {
          global.pathLinkFollowed = true;
          if (ParamsList?.trackId || ParamsList?.orgHomePage) {
            branchLinkFollowed(
              ParamsList,
              loggedInUserId,
              loggedInUserEmail,
              Segment
            );
          }
        }
        let trackIdIS = ParamsList?.trackId;
        if (ParamsList?.trackId || ParamsList?.orgHomePage) {
          await getUserTrack({ variables: { userId: loggedInUserId } });
          await trackName({ variables: { trackId: trackIdIS } });
          await getTrackName({ variables: { trackId: trackIdIS } });
        }
      })();
    }
  }, [ParamsList]);

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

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
  const deepLinkOnboardingToActionScreen = (trackName: any) => {
    analytics.track("onboarding_to_action_from_deep_link", {
      track_name: trackName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "onboarding_to_action_from_deep_link",
      data: {
        track_name: trackName,
      },
    });
  };

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      if (ParamsList?.orgHomePage) {
        navigation.navigate("LocalPartners", { ParamsList });
        return;
      } else if (
        !IsOrganizationJoin &&
        IsPartnerTrackAvaiable &&
        programTrackEntered &&
        programTrackList?.length >= 0 &&
        userTracksData
      ) {
        if (ParamsList?.trackId) {
          let trackIdIS = ParamsList?.trackId;
          let actionIdIs = ParamsList?.actionId;
          const trackIdExist = userTracksData?.userTracks?.nodes?.find(
            (item: any) => item?.trackId == trackIdIS
          );
          if (userTracksData && trackNameData) {
            // alert(trackIdExist)
            if (trackIdExist) {
              if (ParamsList?.actionId) {
                const actionIdData = trackNameData?.trackActions?.nodes?.find(
                  (item: any) => item?.action?.id == actionIdIs
                );
                // navigation.replace("Root", {
                //   screen: LanguageTranslation("Me", language) || "Me",
                //   params: {
                //       screen: "ActionScreenNew",
                //       params: {
                //         trackTitle: trackNameData?.track?.name,
                //         id: actionIdData?.action?.id,
                //         trackId: ParamsList?.trackId,
                //         dataTags: trackNameData?.track?.dataTags,
                //         deepLinkData: trackNameData?.track,
                //     },
                //   },
                // });
              } else {
                navigation.replace("Root", {
                  screen: LanguageTranslation("Me", language) || "Me",
                  params: {
                    screen: "ProgramsDetail",
                    params: {
                      trackId: trackIdExist?.trackId,
                      ownerId: trackIdExist?.ownerId,
                      trackItem: "",
                    },
                  },
                });
              }
              // navigation.navigate("PathDiscoverScreen", { switchTab: true });
            } else if (!trackIdExist) {
              alert("hello2");
              navigation.navigate("PathDiscoverScreen", {
                switchTab: true,
              });
              // navigation.navigate("PathDiscoverScreen", { switchTab: true });
            }
          }
        }
      } else if (ParamsList?.actionId) {
        const actionIdData = trackNameData?.trackActions?.nodes?.find(
          (item: any) => item?.action?.id == ParamsList?.actionId
        );
        navigation.navigate("ActionScreen", {
          trackTitle: trackNameData?.track?.name,
          id: ParamsList?.actionId,
          trackId: ParamsList?.trackId,
          dataTags: trackNameData?.track?.dataTags,
          deepLinkData: "",
        });
      }
    }
  }, [userTracksData, trackNameData, programTrackEntered]);
  // console.log(hasBranchDeepLinkValue)
  // useEffect(() => {
  //   if (hasBranchDeepLinkValue === false) {
  //     analytics.identify(loggedInUserId);
  //     (async () => {
  //       if (
  //         !IsOrganizationJoin &&
  //         IsPartnerTrackAvaiable &&
  //         programTrackData?.userTracks?.nodes?.length >= 0 &&
  //         programTrackEntered &&
  //         programTrackList?.length >= 0 &&
  //         userTracksData &&
  //         ParamsList?.orgHomePage
  //       ) {
  //         if (ParamsList?.trackId) {
  //           let trackIdIS = ParamsList?.trackId;
  //           let actionIdIs = ParamsList?.actionId;
  //           if (programTrackList?.length > 0 && programTrackEntered) {
  //             const trackIdExist = userTracksData?.userTracks?.nodes?.find(
  //               (item: any) => item?.trackId == trackIdIS
  //             );
  //             const item = programTrackList?.find(
  //               (track: any) => track?.id == trackIdIS
  //             );
  //             if (trackIdIS && actionIdIs) {
  //               if (userTracksData && trackNameData) {
  //                 if (trackNameData?.track === null) {
  //                   deepLinkPathPreview(singleTrackdata?.track?.name);
  //                   navigation.navigate("LocalPartners", { ParamsList });
  //                 } else if (trackNameData?.track !== null) {
  //                   const actionIdData =
  //                     trackNameData?.trackActions?.nodes?.find(
  //                       (item: any) => item?.action?.id == actionIdIs
  //                     );
  //                   if (trackNameData && trackIdExist && actionIdData) {
  //                     if (deeplinkModalValue) {
  //                       deepLinkOnboardingToActionScreen(
  //                         trackNameData?.track?.name
  //                       );
  //                     } else {
  //                       deepLinkActionScreen(trackNameData?.track?.name);
  //                     }
  //                     navigation.navigate("ActionScreen", {
  //                       trackTitle: trackNameData?.track?.name,
  //                       id: actionIdData?.action?.id,
  //                       trackId: ParamsList?.trackId,
  //                       dataTags: trackNameData?.track?.dataTags,
  //                       deepLinkData: item,
  //                     });
  //                     SetBranchDeepLink(true);
  //                   } else if (trackIdExist?.trackId) {
  //                     deepLinkToPathDetail(trackNameData?.track?.name);
  //                     navigation.navigate("ProgramsDetail", {
  //                       ownerId: item?.ownerId,
  //                       trackId: item?.id,
  //                       trackItem: item,
  //                     });
  //                     SetBranchDeepLink(true);
  //                   } else if (!trackIdExist) {
  //                     deepLinkPathPreview(singleTrackdata?.track?.name);
  //                     navigation.navigate("LocalPartners", { ParamsList });
  //                   }
  //                 }
  //               }
  //             } else if (ParamsList?.trackId) {
  //               if (trackNameData?.track !== null) {
  //                 if (trackIdExist?.trackId) {
  //                   deepLinkToPathDetail(trackNameData?.track?.name);
  //                   navigation.navigate("ProgramsDetail", {
  //                     ownerId: item?.ownerId,
  //                     trackId: item?.id,
  //                     trackItem: item,
  //                   });
  //                   SetBranchDeepLink(true);
  //                 } else if (!trackIdExist) {
  //                   deepLinkPathPreview(singleTrackdata?.track?.name);
  //                   navigation.navigate("LocalPartners", { ParamsList });
  //                 }
  //               }
  //             }
  //           } else {
  //             deepLinkPathPreview(singleTrackdata?.track?.name);
  //             navigation.navigate("LocalPartners", { ParamsList });
  //           }
  //         } else if (
  //           ParamsList?.trackId &&
  //           trackNameData &&
  //           programTrackData?.userTracks?.nodes?.length === 0 &&
  //           programTrackList?.length === 0
  //         ) {
  //           deepLinkPathPreview(singleTrackdata?.track?.name);
  //           navigation.navigate("LocalPartners", { ParamsList });
  //         } else if (ParamsList?.orgHomePage) {
  //           navigation.navigate("LocalPartners", { ParamsList });
  //         }
  //       } else if (
  //         userTracksData &&
  //         ParamsList?.trackId &&
  //         programTrackList?.length >= 0 &&
  //         programTrackEntered &&
  //         trackNameData &&
  //         programTrackData?.userTracks?.nodes?.length >= 0
  //       ) {
  //         let trackIdIS = ParamsList?.trackId;
  //         let actionIdIs = ParamsList?.actionId;
  //         if (programTrackList?.length > 0 && programTrackEntered) {
  //           const trackIdExist = userTracksData?.userTracks?.nodes?.find(
  //             (item: any) => item?.trackId == trackIdIS
  //           );
  //           const item = programTrackList?.find(
  //             (track: any) => track?.id == trackIdIS
  //           );
  //           if (trackIdIS && actionIdIs) {
  //             if (userTracksData && trackNameData) {
  //               if (trackNameData?.track === null) {
  //                 deepLinkPathPreview(singleTrackdata?.track?.name);
  //                 navigation.replace("PathOnboarding");
  //               } else if (trackNameData?.track !== null) {
  //                 const actionIdData = trackNameData?.trackActions?.nodes?.find(
  //                   (item: any) => item?.action?.id == actionIdIs
  //                 );
  //                 if (trackNameData && trackIdExist && actionIdData) {
  //                   if (deeplinkModalValue) {
  //                     deepLinkOnboardingToActionScreen(
  //                       trackNameData?.track?.name
  //                     );
  //                   } else {
  //                     deepLinkActionScreen(trackNameData?.track?.name);
  //                   }
  //                   navigation.navigate("ActionScreen", {
  //                     trackTitle: trackNameData?.track?.name,
  //                     id: actionIdData?.action?.id,
  //                     trackId: ParamsList?.trackId,
  //                     dataTags: trackNameData?.track?.dataTags,
  //                     deepLinkData: item,
  //                   });
  //                   SetBranchDeepLink(true);
  //                 } else if (trackIdExist?.trackId) {
  //                   deepLinkToPathDetail(trackNameData?.track?.name);
  //                   navigation.navigate("ProgramsDetail", {
  //                     ownerId: item?.ownerId,
  //                     trackId: item?.id,
  //                     trackItem: item,
  //                   });
  //                   SetBranchDeepLink(true);
  //                 } else if (!trackIdExist) {
  //                   deepLinkPathPreview(singleTrackdata?.track?.name);
  //                   navigation.replace("PathOnboarding");
  //                 }
  //               }
  //             }
  //           } else if (ParamsList?.trackId) {
  //             if (trackNameData?.track !== null) {
  //               if (trackIdExist?.trackId) {
  //                 deepLinkToPathDetail(trackNameData?.track?.name);
  //                 navigation.navigate("ProgramsDetail", {
  //                   ownerId: item?.ownerId,
  //                   trackId: item?.id,
  //                   trackItem: item,
  //                 });
  //                 SetBranchDeepLink(true);
  //               } else if (!trackIdExist) {
  //                 deepLinkPathPreview(singleTrackdata?.track?.name);
  //                 navigation.replace("PathOnboarding");
  //               }
  //             }
  //           }
  //         }
  //       } else if (
  //         ParamsList?.trackId &&
  //         trackNameData &&
  //         programTrackData?.userTracks?.nodes?.length === 0 &&
  //         programTrackList?.length === 0
  //       ) {
  //         deepLinkPathPreview(singleTrackdata?.track?.name);
  //         navigation.replace("PathOnboarding");
  //       }
  //     })();
  //   }
  // }, [userTracksData, trackNameData, programTrackEntered]);

  return (
    <View style={styles.morePathMain}>
      <View style={{ marginTop: 35 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.HomeContainer}>
            <Text style={styles.featured}>
              {LanguageTranslation("HOME_FEATURED", language)}
            </Text>
            <Text
              style={styles.seeall}
              onPress={() => handleNavigationSeeALl()}
            >
              {LanguageTranslation("HOME_VIEWALL_BUTTON", language)}
            </Text>
          </View>
          <TreeListComponent
            allActionLoading={allActionLoading}
            tracksList={allActionList?.trackActions?.nodes}
            navigation={navigation}
            screen={"HomeScreen"}
          />

          <Text style={styles.Impact}>
            {LanguageTranslation("HOME_IMPACT", language)}
          </Text>
          <Swiper
            ref={swiperRef}
            paginationStyle={{ marginTop: 50 }}
            activeDotColor={Colors.accentCoral}
            dotColor={"#999999"}
            activeDotStyle={{
              backgroundColor: Colors.accentCoral,
              height: 11,
              width: 11,
              borderRadius: 20,
            }}
            height={245}
            autoplay={true}
            autoplayTimeout={5}
          >
            {impactImageData.map((item) => {
              return (
                <TouchableOpacity onPress={() => next()}>
                  <Image
                    style={styles.socialImg}
                    alt="data"
                    height={180}
                    width={180}
                    source={{ uri: item?.image?.url }}
                  />
                </TouchableOpacity>
              );
            })}
          </Swiper>

          <View>
            <Text style={styles.explore}>
              {LanguageTranslation("HOME_EXPLORE", language)}
            </Text>
            <View>
              <TagsComponent
                onPress={onPress}
                dataTagsList={[]}
                navigation={navigation}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default HomeScreen;
