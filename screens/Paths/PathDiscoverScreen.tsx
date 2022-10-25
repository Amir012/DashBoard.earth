import { View } from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import { TABS } from './PathConstants';
import PathTabBar from './Tabs/PathTabBar';
import MyPathTab from './Tabs/MyPathTab';
import MorePathTab from './Tabs/MorePathTab';
import { styles } from './styles';
import {
  useRecoilState,
  useRecoilValue,
  useResetRecoilState,
  useSetRecoilState,
} from 'recoil';
import { useApolloClient, useLazyQuery, useQuery } from '@apollo/client';
import { useSegment } from 'hooks/useSegment';
import {
  BranchParamsList,
  deepLinkModal,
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
  JoinNewPath,
} from 'services/state';
import { ACCESS_TOKEN } from 'services/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IS_LOGGED_IN } from 'modules/Auth';
import { getRecurringDay } from 'screens/ProgramsDetailView/components/subComponents/DateDisplay';
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_NAME,
  GET_TRACK_TYPES,
  GET_USER_TRACKS,
  USER_LOCATION_TYPE,
} from 'modules/Actions';
import {
  GET_GROUPS,
  GET_PROGRAM_DISCOVERY_TRACKS,
  GET_PROGRAM_TRACKS,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  GET_USER_MEMBERSHIP,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from 'modules/Program';
import { analytics } from 'services/analytics';
import { MatureTreeRecuringCA } from 'screens/ProgramsDetailView/components/subComponents/RecurringCareAction';
import { LanguageTranslation } from 'utils/LanguageData';
import { useIsFocused } from '@react-navigation/native';

const PathDiscoverScreen = ({ navigation, route }) => {
  const { Segment } = useSegment();
  const setLanguageData = useSetRecoilState(LanguageData);
  const language = useRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocaleLeader = useSetRecoilState(LocaleLedaerData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const mainScreen = LanguageTranslation('PROGRAMS', language[0]);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const ParamsList = useRecoilValue(BranchParamsList);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const [programTrackEntered, setProgramTrackEntered] = useState(false);
  const [loadingNextScreen, isDataFromPreviousScreen] = useState(true);
  const setJoinNewPath = useSetRecoilState(JoinNewPath);
  const fromJoinedPath = useRecoilValue(JoinNewPath);
  const [programTrackList, setProgramTrackList] = useState([]);
  const [loadingTrack, setLoadingTrack] = useState(true);
  const [loadingMorePath, setLoadingMorePath] = useState(true);
  const client = useApolloClient();
  const resetList = useResetRecoilState(LoggedInUserId);
  const setProgrammeJoin = useSetRecoilState(ProgramJoin);
  const localeLeader = useRecoilState(LocaleLedaerData);
  const [programsList, setProgramsList] = useState([]);
  const [initialPath, setInitialPath] = useState(false);
  const isFocused = useIsFocused();
  const userLocation = useRecoilValue(UserSavedLocation);

  useEffect(() => {
    if (isFocused && fromJoinedPath) {
      setInitialPath(true);
      setLoadingTrack(true);
      setLoadingMorePath(true);
      setProgramTrackList([]);
      setProgramsList([]);
      callAllTrackFun();
      setJoinNewPath(false);
    }
  }, [isFocused]);

  const handleLogout = useCallback(async () => {
    AsyncStorage.removeItem('pagination');
    AsyncStorage.removeItem('ADDRESS');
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
        routes: [{ name: 'GetStarted' }],
      });
    });
  }, []);
  useEffect(() => {
    setProgrammeJoin(true);
  });

  const {
    data: objectTypeData,
    loading: objectTypeLoading,
    error: objectTypeError,
  } = useQuery(GET_OBJECT_TYPES, {
    fetchPolicy: 'network-only',
  });

  const [
    getMoreProgramTracks,
    { data: programTrackData, loading: programTrackLoading },
  ] = useLazyQuery(GET_PROGRAM_TRACKS, {
    fetchPolicy: 'no-cache',
  });

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: 'no-cache',
    });

  const [getGroups, { data: GroupsData }] = useLazyQuery(GET_GROUPS, {
    fetchPolicy: 'no-cache',
  });

  useEffect(() => {
    if (route?.params?.child?.trackId && deeplinkModalValue === false) {
      analytics.identify(loggedInUserId);
      analytics.track('program detail page - open', {
        $track_name: route?.params?.child?.trackName,
      });
      Segment.trackWithProperties('program detail page - open', {
        $track_name: route?.params?.child?.trackName,
      });
      Segment.identify(loggedInUserId);
      Segment.identifyWithTraits(loggedInUserId, {
        $track_name: route?.params?.child?.trackName,
      });
      navigation.navigate('Root', {
        screen: mainScreen ? mainScreen : 'Programs',
        params: {
          screen: 'ProgramsDetail',
          params: {
            ownerId: route?.params?.child?.ownerId,
            trackId: route?.params?.child?.trackId,
            trackItem: route?.params?.child?.trackItem,
            previousScreen: 'ProgramCongrats',
          },
        },
      });
    }
    isDataFromPreviousScreen(false);
  }, []);

  useEffect(() => {
    if (!locationLoading && locationData) {
      const location = {
        type: 'Point',
        coordinates: [
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[0],
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[1],
        ],
      };
      setLocation(location);
      (async () => {
        const userId: any = await AsyncStorage.getItem('USER_ID');
        if (userId) {
          getMoreProgramTracks({
            variables: {
              userId: userId,
              location: {
                type: 'Point',
                coordinates: locationData?.userSettings?.nodes[0]?.location
                  ?.geojson?.coordinates || [0, 0],
              },
            },
          });
          getProgramtracks({
            variables: { userId: userId, location: location },
          });
        }
      })();
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      } else {
        setLocationForBounds(null);
      }
      getGroups({
        variables: {
          location: {
            type: 'Point',
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    ProgramListFun();
  }, [programTrackData, programTrackLoading, userTracksData]);

  const ProgramListFun = () => {
    let array: any = [];
    let finalArray: any = [];
    let exist = false;
    if (!programTrackLoading && programTrackData && userTracksData) {
      programTrackData?.tracks?.nodes?.filter((item) => array.push(item));
      programTrackData?.boundsTrack?.nodes?.filter((item) => {
        if (item?.bounds === null) {
          array.push(item);
        }
      });
      const unique = [
        ...new Set(
          localeLeader[0]?.map(
            (item) =>
              item?.entity?.tracksByTrackGroupGroupIdAndTrackId?.nodes[0]?.id
          )
        ),
      ];
      unique?.map((child) => {
        array?.map((value) => {
          if (value?.id === child) {
            exist = true;
          }
        });
        if (!exist) {
          programTrackData?.TrackWithoutFilter?.nodes?.map((item) => {
            if (item?.id === child) {
              array.push(item);
            }
          });
        }
      });
      array?.map((item) => {
        let existTrack = userTracksData?.userTracks?.nodes?.find(
          (value) => value?.trackId === item?.id
        );
        if (!existTrack) {
          finalArray.push(item);
        }
      });
      finalArray.sort(function (a, b) {
        return a?.feedOrder - b?.feedOrder;
      });
      setProgramsList([...finalArray]);
      setLoadingMorePath(false);
    }
  };

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        handleLogout();
      }
    })();
  }, [objectTypeError, objectTypeData]);

  const [getProgramtracks, { data, loading }] = useLazyQuery(
    GET_PROGRAM_DISCOVERY_TRACKS,
    {
      fetchPolicy: 'no-cache',
    }
  );

  useEffect(() => {
    if (data && data?.userTracks && !loading && objectTypeData) {
      setProgramTrackListFun();
    }
  }, [data]);

  const setProgramTrackListFun = () => {
    if (data?.userTracks?.nodes?.length <= 0) {
      navigation.navigate('PathOnboarding');
    } else {
      let completeData: any = [];
      const trackIds = [
        ...new Set(data?.userTracks?.nodes?.map((item) => item?.track?.id)),
      ];
      for (let i = 0; i < trackIds?.length; i++) {
        const idExist = data?.tracks?.nodes.find(
          (item) => trackIds[i] === item?.id
        );
        if (idExist) {
          let existData = data?.tracks?.nodes.find(
            (item) => trackIds[i] === item?.id
          );
          let dueDate = false;
          let careData = MatureTreeRecuringCA(
            objectTypeData?.objectTypes?.nodes,
            data
          );
          const { matureActionsArray } = careData;
          matureActionsArray?.map((item) => {
            if (
              !dueDate &&
              ['Now', 'Today'].includes(getRecurringDay(item, data))
            ) {
              dueDate = true;
            }
          });
          completeData.push({
            ...existData,
            userActions: data?.userActions,
            careActionDueDate: dueDate,
          });
        }
      }
      setProgramTrackList(completeData);
      setLoadingTrack(false);
      setProgramTrackEntered(true);
    }
  };

  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: 'network-only',
    });

  const { data: trackTypeData, loading: trackTypeLoading } = useQuery(
    GET_TRACK_TYPES,
    {
      fetchPolicy: 'network-only',
    }
  );

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: 'network-only',
    }
  );

  const [
    isCurrentUserGroupMemberOfAnyGroup,
    {
      data: currentuserlocalLeaderData,
      loading: currentuserlocalLeaderLoading,
      error: currentuserlocalLeaderError,
    },
  ] = useLazyQuery(IS_CURRENT_USER_MEMBER_OF_ANY_GROUP, {
    fetchPolicy: 'network-only',
  });

  React.useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeData?.userLocationTypes?.nodes);
    }
  }, [locationTypeData, locationTypeLoading]);

  React.useEffect(() => {
    if (!currentuserlocalLeaderLoading && currentuserlocalLeaderData) {
      if (currentuserlocalLeaderData?.groupMemberships?.nodes?.length > 0) {
        setLocaleLeader(currentuserlocalLeaderData?.groupMemberships?.nodes);
      }
    }
  }, [
    currentuserlocalLeaderData,
    currentuserlocalLeaderLoading,
    currentuserlocalLeaderError,
  ]);

  useEffect(() => {
    callAllTrackFun();
  }, []);

  const callAllTrackFun = () => {
    (async () => {
      const userId: any = await AsyncStorage.getItem('USER_ID');
      const selectedLanguage = await AsyncStorage.getItem('Language');
      if (userId) {
        setUserID(userId);
        getUserLocation({ variables: { userId } });
        userTracks({ variables: { userId } });
        isCurrentUserGroupMemberOfAnyGroup({ variables: { userId } });
        userMemberShipQuery({ variables: { id: userId } });
      }
      if (selectedLanguage) {
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
    })();
  };

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        let trackIdIS = ParamsList?.trackId;
        if (trackIdIS) {
          await trackName({ variables: { trackId: trackIdIS } });
          await getTrackName({ variables: { trackId: trackIdIS } });
        }
      })();
    }
  }, [ParamsList]);

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
    {
      fetchPolicy: 'no-cache',
    }
  );

  const [userTracks, { data: userTracksData, loading: TrackDataLoading }] =
    useLazyQuery(GET_USER_TRACKS, {
      fetchPolicy: 'network-only',
    });

  const [trackName, { data: trackNameData, loading: TrackLoading }] =
    useLazyQuery(GET_TRACK_NAME, {
      fetchPolicy: 'network-only',
    });

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      analytics.identify(loggedInUserId);
      (async () => {
        if (
          ParamsList?.trackId &&
          programTrackList?.length > 0 &&
          programTrackEntered &&
          data?.tracks?.nodes?.length > 0
        ) {
          let trackIdIS = ParamsList?.trackId;
          let actionIdIs = ParamsList?.actionId;
          if (programTrackList?.length > 0 && programTrackEntered) {
            setTimeout(() => {
              const trackIdExist = userTracksData?.userTracks?.nodes?.find(
                (item) => item?.trackId == trackIdIS
              );
              const item = programTrackList?.find(
                (track) => track?.id == trackIdIS
              );
              if (trackIdIS && actionIdIs) {
                if (userTracksData && trackNameData) {
                  if (trackNameData?.track === null) {
                    analytics.track('deep linking - taken to path preview', {
                      trackName: singleTrackdata?.track?.name,
                    });
                    Segment.trackWithProperties(
                      'deep linking - taken to path preview',
                      {
                        trackName: singleTrackdata?.track?.name,
                      }
                    );
                    navigation.replace('PathOnboarding');
                  } else if (trackNameData?.track !== null) {
                    const actionIdData =
                      trackNameData?.trackActions?.nodes?.find(
                        (item) => item?.action?.id == actionIdIs
                      );
                    if (trackNameData && trackIdExist && actionIdData) {
                      if (deeplinkModalValue) {
                        analytics.track(
                          'deep linking - taken through onboarding to action',
                          {
                            trackName: trackNameData?.track?.name,
                            actionName: actionIdData?.action?.title,
                          }
                        );
                        Segment.trackWithProperties(
                          'deep linking - taken through onboarding to action',
                          {
                            trackName: trackNameData?.track?.name,
                            actionName: actionIdData?.action?.title,
                          }
                        );
                      } else {
                        analytics.track('deep linking - taken to action', {
                          trackName: trackNameData?.track?.name,
                          actionName: actionIdData?.action?.title,
                        });
                        Segment.trackWithProperties(
                          'deep linking - taken to action',
                          {
                            trackName: trackNameData?.track?.name,
                            actionName: actionIdData?.action?.title,
                          }
                        );
                      }
                      navigation.navigate('ActionScreen', {
                        trackTitle: trackNameData?.track?.name,
                        id: actionIdData?.action?.id,
                        trackId: ParamsList?.trackId,
                        dataTags: trackNameData?.track?.dataTags,
                        deepLinkData: item,
                      });
                      SetBranchDeepLink(true);
                    } else if (trackIdExist?.trackId) {
                      analytics.track('deep linking - taken to path detail', {
                        trackName: trackNameData?.track?.name,
                      });
                      Segment.trackWithProperties(
                        'deep linking - taken to path detail',
                        {
                          trackName: trackNameData?.track?.name,
                        }
                      );
                      navigation.navigate('ProgramsDetail', {
                        ownerId: item?.ownerId,
                        trackId: item?.id,
                        trackItem: item,
                      });
                      SetBranchDeepLink(true);
                    } else if (!trackIdExist) {
                      analytics.track('deep linking - taken to path preview', {
                        trackName: singleTrackdata?.track?.name,
                      });
                      Segment.trackWithProperties(
                        'deep linking - taken to path preview',
                        {
                          trackName: singleTrackdata?.track?.name,
                        }
                      );
                      navigation.replace('PathOnboarding');
                    }
                  }
                }
              } else if (ParamsList?.trackId) {
                if (trackNameData?.track !== null) {
                  if (trackIdExist?.trackId) {
                    analytics.track('deep linking - taken to path detail', {
                      trackName: trackNameData?.track?.name,
                    });
                    Segment.trackWithProperties(
                      'deep linking - taken to path detail',
                      {
                        trackName: trackNameData?.track?.name,
                      }
                    );
                    navigation.navigate('ProgramsDetail', {
                      ownerId: item?.ownerId,
                      trackId: item?.id,
                      trackItem: item,
                    });
                    SetBranchDeepLink(true);
                  } else if (!trackIdExist) {
                    analytics.track('deep linking - taken to path preview', {
                      trackName: singleTrackdata?.track?.name,
                    });
                    Segment.trackWithProperties(
                      'deep linking - taken to path preview',
                      {
                        trackName: singleTrackdata?.track?.name,
                      }
                    );
                    navigation.replace('PathOnboarding');
                  }
                }
              }
            }, 1500);
          }
        } else if (
          ParamsList?.trackId &&
          data?.user?.userTracks?.nodes?.length === 0 &&
          programTrackList?.length === 0
        ) {
          analytics.track('deep linking - taken to path preview', {
            trackName: singleTrackdata?.track?.name,
          });
          Segment.trackWithProperties('deep linking - taken to path preview', {
            trackName: singleTrackdata?.track?.name,
          });
          navigation.replace('PathOnboarding');
        }
      })();
    }
  }, [userTracksData, trackNameData, programTrackEntered]);

  useEffect(() => {
    if (languageData && !languageLoading) {
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

  useEffect(() => {
    if (trackTypeData && !trackTypeLoading) {
      var careData = trackTypeData?.trackTypes?.nodes?.find(
        (item) => item?.ref === 'CARE'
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

  const [userMemberShipQuery] = useLazyQuery(GET_USER_MEMBERSHIP, {
    fetchPolicy: 'network-only',
  });

  return (
    <View style={styles.main}>
      <View style={styles.background} />
      <PathTabBar
        initialPath={initialPath}
        navigation={navigation}
        route={route}
      >
        {(selectedTab: string) => {
          switch (selectedTab) {
            case TABS.MYPATHS:
              return (
                <MyPathTab
                  navigation={navigation}
                  PathData={programTrackList}
                  loading={loadingTrack}
                />
              );
            case TABS.MOREPATHS:
              return (
                <MorePathTab
                  programList={programsList}
                  loading={loadingMorePath}
                  GroupsData={GroupsData}
                  navigation={navigation}
                />
              );
            default:
          }
        }}
      </PathTabBar>
    </View>
  );
};
export default PathDiscoverScreen;
