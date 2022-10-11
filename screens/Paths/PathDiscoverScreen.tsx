import { View } from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import { TABS } from './PathConstants';
import PathTabBar from './Tabs/PathTabBar';
import MyPathTab from './Tabs/MyPathTab';
import MorePathTab from './Tabs/MorePathTab';
import { styles } from './styles';
import {
  useRecoilState,
  useResetRecoilState,
  useSetRecoilState,
} from 'recoil';
import { useApolloClient, useLazyQuery, useQuery } from '@apollo/client';
import { useSegment } from 'hooks/useSegment';
import {
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
} from 'services/state';
import { ACCESS_TOKEN } from 'services/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IS_LOGGED_IN } from 'modules/Auth';
import { getRecurringDay } from 'screens/ProgramsDetailView/components/subComponents/DateDisplay';
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from 'modules/Actions';
import {
  GET_GROUPS,
  GET_PROGRAM_DISCOVERY_TRACKS,
  GET_PROGRAM_TRACKS,
  GET_USER_LOCATION,
  GET_USER_MEMBERSHIP,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from 'modules/Program';
import { analytics } from 'services/analytics';
import { MatureTreeRecuringCA } from 'screens/ProgramsDetailView/components/subComponents/RecurringCareAction';

const PathDiscoverScreen = ({ navigation, route }) => {
  const setLanguageData = useSetRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocaleLeader = useSetRecoilState(LocaleLedaerData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const { Segment } = useSegment();
  const [programTrackList, setProgramTrackList] = useState([]);
  const [loadingTrack, setLoadingTrack] = useState(true);
  const client = useApolloClient();
  const resetList = useResetRecoilState(LoggedInUserId);

  const localeLeader = useRecoilState(LocaleLedaerData);
  const [programsList, setProgramsList] = useState([]);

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

  const {
    data: objectTypeData,
    loading: objectTypeLoading,
    error: objectTypeError,
  } = useQuery(GET_OBJECT_TYPES, {
    fetchPolicy: 'network-only',
  });

  const [getMoreProgramTracks, { data: programTrackData, loading: programTrackLoading }] = useLazyQuery(
    GET_PROGRAM_TRACKS,
    {
      fetchPolicy: 'no-cache',
    }
  );

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
  useLazyQuery(GET_USER_LOCATION, {
    fetchPolicy: 'no-cache',
  });

  const [getGroups, { data: GroupsData }] = useLazyQuery(GET_GROUPS, {
    fetchPolicy: 'no-cache',
  });

  useEffect(() => {
    if (!locationLoading && locationData) {
      (async () => {
        const userId: any = await AsyncStorage.getItem('USER_ID');
        if (userId) {
          getMoreProgramTracks({
            variables: {
              userId: userId,
              location: {
                type: 'Point',
                coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
                  ?.coordinates || [0, 0],
              },
            },
          });
        }
      })();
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
    let array: any = [];
    let exist = false;
    if (!programTrackLoading && programTrackData) {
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
      array.sort(function (a, b) {
        return a?.feedOrder - b?.feedOrder;
      });
      setProgramsList([...array]);
      setLoadingTrack(false);
    }
  }, [programTrackData, programTrackLoading]);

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
    (async () => {
      const userId: any = await AsyncStorage.getItem('USER_ID');
      const selectedLanguage = await AsyncStorage.getItem('Language');
      if (userId) {
        setUserID(userId);
        isCurrentUserGroupMemberOfAnyGroup({ variables: { userId } });
        userMemberShipQuery({ variables: { id: userId } });
        getProgramtracks({ variables: { userId } });
        getUserLocation({ variables: { userId } });
      }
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

  useEffect(() => {
    if (loading) {
      setLoadingTrack(true);
    }
    if (data && data?.userTracks && !loading && objectTypeData) {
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
          completeData.push({ ...existData, careActionDueDate: dueDate });
        }
      }
      setProgramTrackList(completeData);
      setLoadingTrack(false);
      if (completeData?.length <= 0) {
        navigation.replace('PathOnboarding', { Previous_Screen: 'LAWin' });
      }
    }
  }, [data, loading, objectTypeData]);

  return (
    <View style={styles.main}>
      <View style={styles.background} />
      <PathTabBar 
        navigation={navigation} 
        route={route}>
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
                    loading={loadingTrack}
                    GroupsData={GroupsData}
                    navigation={navigation}/>
                );
            default:
          }
        }}
      </PathTabBar>
    </View>
  );
};
export default PathDiscoverScreen;
