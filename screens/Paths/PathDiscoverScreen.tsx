import { View, BackHandler } from 'react-native';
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
  UserSavedLocationWithBound,
  SelectedLanguageString,
  partnerTrackAvaiable,
  organizationJoin,
  actionDetailOpen,
} from 'services/state';
import { ACCESS_TOKEN } from 'services/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IS_LOGGED_IN } from 'modules/Auth';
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
  GET_PROGRAM_TRACKS,
  GET_SINGLE_TRACK_NAME,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from 'modules/Program';
import { analytics } from 'services/analytics';
import { LanguageTranslation } from 'utils/LanguageData';
import { useIsFocused } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';

interface Props {
  navigation: any;
  route: any
}

const PathDiscoverScreen: React.FC<Props> = ({ navigation, route }) => {
  const { Segment } = useSegment();
  const setLanguageData = useSetRecoilState(LanguageData);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const language = useRecoilState(LanguageData);
  const IsOrganizationJoin = useRecoilValue(organizationJoin);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const IsPartnerTrackAvaiable = useRecoilValue<any>(partnerTrackAvaiable);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocaleLeader = useSetRecoilState(LocaleLedaerData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const userSavedLocationWithBound = useRecoilValue<any>(UserSavedLocationWithBound);
  const mainScreen = LanguageTranslation('PROGRAMS', language[0]);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const selectedLanguage = useRecoilValue(SelectedLanguageString);
  const [programTrackEntered, setProgramTrackEntered] = useState(false);
  const setJoinNewPath = useSetRecoilState(JoinNewPath);
  const fromJoinedPath = useRecoilValue(JoinNewPath);
  const [programTrackList, setProgramTrackList] = useState([]);
  const [loadingTrack, setLoadingTrack] = useState(true);
  const [loadingMorePath, setLoadingMorePath] = useState(true);
  const client = useApolloClient();
  const resetList = useResetRecoilState(LoggedInUserId);
  const setProgrammeJoin = useSetRecoilState(ProgramJoin);
  const [programsList, setProgramsList] = useState([]);
  const [initialPath, setInitialPath] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused && fromJoinedPath) {
      setInitialPath(true);
      setLoadingTrack(true);
      setLoadingMorePath(true);
      setProgramTrackList([]);
      setProgramsList([]);
      setProgramTrackListFun();
      setJoinNewPath(false);
    }
  }, [isFocused]);

  useFocusEffect(
    React.useCallback(() => {
      setActionDetailOpen(false);
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [])
  );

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

  const [getUserTrack, { data: userTracksData }] =
    useLazyQuery(GET_USER_TRACKS, {
      fetchPolicy: 'network-only',
    });

  const [trackName, { data: trackNameData }] =
    useLazyQuery(GET_TRACK_NAME, {
      fetchPolicy: 'network-only',
    });


  const { data: programTrackData, loading: programTrackLoading } = useQuery(GET_PROGRAM_TRACKS, {
    variables: {
      userId: loggedInUserId,
      location: {
        type: 'Point',
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]?.location?.geojson?.coordinates || [0, 0],
      },
    },
    fetchPolicy: 'network-only',
  });

  const { data: GroupsData } = useQuery(GET_GROUPS, {
    variables: {
      location: {
        type: 'Point',
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]?.location?.geojson
          ?.coordinates || [0, 0],
      },
    },
    fetchPolicy: 'no-cache',
  });

  useEffect(() => {
    if (route?.params?.child?.trackId && deeplinkModalValue === false) {
      analytics.identify(loggedInUserId);
      analytics.track('program detail page - open', {
        $track_name: route?.params?.child?.trackNameWithoutLocale,
        $path_owner_name: route?.params?.child?.ownerName
      });
      Segment?.cio?.track(loggedInUserId, {
        name: 'program detail page - open', data: {
          'Track Name': route?.params?.child?.trackNameWithoutLocale,
          'Path Owner Name': route?.params?.child?.ownerName
        }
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
  }, []);

  useEffect(() => {
    if (userSavedLocationWithBound) {
      const location = {
        type: 'Point',
        coordinates: [
          userSavedLocationWithBound?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[0],
          userSavedLocationWithBound?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[1],
        ],
      };
      setLocation(location);
      if (userSavedLocationWithBound?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(userSavedLocationWithBound?.userSettings?.nodes[0]?.bounds);
      } else {
        setLocationForBounds(null);
      }
    }
  }, [userSavedLocationWithBound]);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        handleLogout();
      }
    })();
  }, [objectTypeError, objectTypeData]);

  useEffect(() => {
    if (programTrackData && !programTrackLoading) {
      setProgramTrackListFun();
    }
  }, [programTrackData, programTrackLoading]);

  const setProgramTrackListFun = () => {
    if (programTrackData?.userTracks?.totalCount <= 0) {
      navigation.navigate('PathOnboarding');
    } else {
      let completeData: any = [];
      const trackIds = [
        ...new Set(programTrackData?.userTracks?.nodes?.map((item: any) => item?.trackId)),
      ];
      for (let i = 0; i < trackIds?.length; i++) {
        const idExist = programTrackData?.tracks?.nodes.find(
          (item: any) => trackIds[i] === item?.id
        );
        if (idExist) {
          let trackData;
          programTrackData?.tracks?.nodes?.map(
            (item: any) => {
              if (trackIds[i] === item?.id) {
                trackData = item;
              }
            }
          );
          let existData = programTrackData?.tracks?.nodes?.find(
            (item: any) => trackIds[i] === item?.id
          );

          completeData.push({
            track: trackData,
            ...existData,
            userActions: programTrackData?.userActions,
            completedUserActions: programTrackData?.completedUserActions
          });
        }
      }
      setProgramTrackList([...completeData]);
      setLoadingTrack(false);
      setProgramTrackEntered(true);

      let array: any = [];
      let finalArray: any = [];
      programTrackData?.tracks?.nodes?.filter((item: any) => {
        let existTrack = array?.find(
          (value: any) => value?.id === item?.id
        );
        if (!existTrack) {
          if (item?.bounds === undefined || item?.bounds === null) {
            array.push(item);
          }
        }
      });
      array?.map((item: any) => {
        let existTrack = programTrackData?.userTracks?.nodes?.find(
          (value: any) => value?.trackId === item?.id
        );
        if (!existTrack) {
          finalArray.push(item);
        }
      });
      finalArray.sort(function (a: any, b: any) {
        return a?.feedOrder - b?.feedOrder;
      });
      setProgramsList([...finalArray]);
      setLoadingMorePath(false);
    }
  };

  const { data: languageData, loading: languageLoading } =
    useQuery(GET_LANGUAGE_VARIABLES, {
      variables: { langCode: selectedLanguage },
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

  const
    { data: currentuserlocalLeaderData,
      loading: currentuserlocalLeaderLoading,
      error: currentuserlocalLeaderError,
    } = useQuery(IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
      {
        variables: { userId: loggedInUserId },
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
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        let trackIdIS = ParamsList?.trackId;
        if (trackIdIS) {
          await getUserTrack({variables: { userId: loggedInUserId }})
          await trackName({ variables: { trackId: trackIdIS } });
          await getTrackName({ variables: { trackId: trackIdIS } });
        } 
        else if(ParamsList?.orgHomePage){
          await getUserTrack({variables: { userId: loggedInUserId }})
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

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      analytics.identify(loggedInUserId);
      (async () => {
        if(!IsOrganizationJoin && IsPartnerTrackAvaiable && programTrackData?.userTracks?.nodes?.length > 0 && programTrackEntered && programTrackList?.length > 0 && userTracksData  && ParamsList?.orgHomePage){
          if (
            ParamsList?.trackId
          ) {
            let trackIdIS = ParamsList?.trackId;
            let actionIdIs = ParamsList?.actionId;
            if (programTrackList?.length > 0 && programTrackEntered) {
                const trackIdExist = userTracksData?.userTracks?.nodes?.find(
                  (item: any) => item?.trackId == trackIdIS
                );
                const item = programTrackList?.find(
                  (track: any) => track?.id == trackIdIS
                );
                if (trackIdIS && actionIdIs) {
                  if (userTracksData && trackNameData) {
                    if (trackNameData?.track === null) {
                      analytics.track('deep linking - taken to path preview', {
                        trackName: singleTrackdata?.track?.name,
                      });
                      Segment?.cio?.track(loggedInUserId, {
                        name: 'deep linking - taken to path preview',
                        data: {
                          trackName: singleTrackdata?.track?.name,
                        }
                      }
                      );
                      navigation.navigate('LocalPartners', {ParamsList});
                    } else if (trackNameData?.track !== null) {
                      const actionIdData =
                        trackNameData?.trackActions?.nodes?.find(
                          (item: any) => item?.action?.id == actionIdIs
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
                          Segment?.cio?.track(loggedInUserId,
                            {
                              name: 'deep linking - taken through onboarding to action',
                              data: {
                                trackName: trackNameData?.track?.name,
                                actionName: actionIdData?.action?.title,
                              }
                            }
                          );
                        } else {
                          analytics.track('deep linking - taken to action', {
                            trackName: trackNameData?.track?.name,
                            actionName: actionIdData?.action?.title,
                          });
                          Segment?.cio?.track(loggedInUserId,
                            {
                              name: 'deep linking - taken to action',
                              data: {
                                trackName: trackNameData?.track?.name,
                                actionName: actionIdData?.action?.title,
                              }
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
                        Segment?.cio?.track(loggedInUserId,
                          {
                            name: 'deep linking - taken to path detail',
                            data: {
                              trackName: trackNameData?.track?.name,
                            }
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
                        Segment?.cio?.track(loggedInUserId,
                          {
                            name: 'deep linking - taken to path preview',
                            data: {
                              trackName: singleTrackdata?.track?.name,
                            }
                          }
                        );
                        navigation.navigate('LocalPartners', {ParamsList});
                      }
                    }
                  }
                } else if (ParamsList?.trackId) {
                  if (trackNameData?.track !== null) {
                    if (trackIdExist?.trackId) {
                      analytics.track('deep linking - taken to path detail', {
                        trackName: trackNameData?.track?.name,
                      });
                      Segment?.cio?.track(loggedInUserId,
                        {
                          name: 'deep linking - taken to path detail',
                          data: {
                            trackName: trackNameData?.track?.name,
                          }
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
                      Segment?.cio?.track(loggedInUserId,
                        {
                          name: 'deep linking - taken to path preview',
                          data: {
                            trackName: singleTrackdata?.track?.name,
                          }
                        }
                      );
                      navigation.navigate('LocalPartners', {ParamsList});
                    }
                  }
                }
            }
          } else if (
            ParamsList?.trackId &&
            programTrackData?.userTracks?.nodes?.length === 0 &&
            programTrackList?.length === 0
          ) {
            analytics.track('deep linking - taken to path preview', {
              trackName: singleTrackdata?.track?.name,
            });
            Segment?.cio?.track(loggedInUserId,
              {
                name: 'deep linking - taken to path preview',
                data: {
                  trackName: singleTrackdata?.track?.name,
                }
              });
              navigation.navigate('LocalPartners', {ParamsList});
          }else if(ParamsList?.orgHomePage){
            navigation.navigate('LocalPartners', {ParamsList});
          }
        }
        else if (
          userTracksData &&
          ParamsList?.trackId &&
          programTrackList?.length > 0 &&
          programTrackEntered &&
          programTrackData?.userTracks?.nodes?.length > 0
        ) {
          let trackIdIS = ParamsList?.trackId;
          let actionIdIs = ParamsList?.actionId;
          if (programTrackList?.length > 0 && programTrackEntered) {
              const trackIdExist = userTracksData?.userTracks?.nodes?.find(
                (item: any) => item?.trackId == trackIdIS
              );
              const item = programTrackList?.find(
                (track: any) => track?.id == trackIdIS
              );
              if (trackIdIS && actionIdIs) {
                if (userTracksData && trackNameData) {
                  if (trackNameData?.track === null) {
                    analytics.track('deep linking - taken to path preview', {
                      trackName: singleTrackdata?.track?.name,
                    });
                    Segment?.cio?.track(loggedInUserId, {
                      name: 'deep linking - taken to path preview',
                      data: {
                        trackName: singleTrackdata?.track?.name,
                      }
                    }
                    );
                    navigation.replace('PathOnboarding');
                  } else if (trackNameData?.track !== null) {
                    const actionIdData =
                      trackNameData?.trackActions?.nodes?.find(
                        (item: any) => item?.action?.id == actionIdIs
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
                        Segment?.cio?.track(loggedInUserId,
                          {
                            name: 'deep linking - taken through onboarding to action',
                            data: {
                              trackName: trackNameData?.track?.name,
                              actionName: actionIdData?.action?.title,
                            }
                          }
                        );
                      } else {
                        analytics.track('deep linking - taken to action', {
                          trackName: trackNameData?.track?.name,
                          actionName: actionIdData?.action?.title,
                        });
                        Segment?.cio?.track(loggedInUserId,
                          {
                            name: 'deep linking - taken to action',
                            data: {
                              trackName: trackNameData?.track?.name,
                              actionName: actionIdData?.action?.title,
                            }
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
                      Segment?.cio?.track(loggedInUserId,
                        {
                          name: 'deep linking - taken to path detail',
                          data: {
                            trackName: trackNameData?.track?.name,
                          }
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
                      Segment?.cio?.track(loggedInUserId,
                        {
                          name: 'deep linking - taken to path preview',
                          data: {
                            trackName: singleTrackdata?.track?.name,
                          }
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
                    Segment?.cio?.track(loggedInUserId,
                      {
                        name: 'deep linking - taken to path detail',
                        data: {
                          trackName: trackNameData?.track?.name,
                        }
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
                    Segment?.cio?.track(loggedInUserId,
                      {
                        name: 'deep linking - taken to path preview',
                        data: {
                          trackName: singleTrackdata?.track?.name,
                        }
                      }
                    );
                    navigation.replace('PathOnboarding');
                  }
                }
              }
          }
        } else if (
          ParamsList?.trackId &&
          programTrackData?.userTracks?.nodes?.length === 0 &&
          programTrackList?.length === 0
        ) {
          analytics.track('deep linking - taken to path preview', {
            trackName: singleTrackdata?.track?.name,
          });
          Segment?.cio?.track(loggedInUserId,
            {
              name: 'deep linking - taken to path preview',
              data: {
                trackName: singleTrackdata?.track?.name,
              }
            });
          navigation.replace('PathOnboarding');
        }
      })();
    }
  }, [userTracksData, trackNameData, programTrackEntered]);

  useEffect(() => {
    if (languageData?.languageDictionaries?.nodes?.length > 0 && !languageLoading) {
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

  useEffect(() => {
    if (trackTypeData && !trackTypeLoading) {
      var careData = trackTypeData?.trackTypes?.nodes?.find(
        (item: any) => item?.ref === 'CARE'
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
