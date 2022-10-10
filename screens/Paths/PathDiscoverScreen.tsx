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
  GET_PROGRAM_DISCOVERY_TRACKS,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  GET_USER_MEMBERSHIP,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from 'modules/Program';
import { analytics } from 'services/analytics';
import { MatureTreeRecuringCA } from 'screens/ProgramsDetailView/components/subComponents/RecurringCareAction';
import { ActivityIndicator } from 'react-native-paper';
import Colors from 'constants/Colors';

const PathDiscoverScreen = ({ navigation, route }) => {
  const setLanguageData = useSetRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocaleLeader = useSetRecoilState(LocaleLedaerData);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const ParamsList = useRecoilValue(BranchParamsList);
  const language = useRecoilState(LanguageData);
  const { Segment } = useSegment();
  const [programTrackList, setProgramTrackList] = useState([]);
  const [programTrackEntered, setProgramTrackEntered] = useState(false);
  const [loadingTrack, setLoadingTrack] = useState(true);
  const [loadingNextScreen, isDataFromPreviousScreen] = useState(true);
  const client = useApolloClient();
  const resetList = useResetRecoilState(LoggedInUserId);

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

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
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
  const [trackName, { data: trackNameData, loading: TrackLoading }] =
    useLazyQuery(GET_TRACK_NAME, {
      fetchPolicy: 'network-only',
    });

  const [userTracks, { data: userTracksData, loading: TrackDataLoading }] =
    useLazyQuery(GET_USER_TRACKS, {
      fetchPolicy: 'network-only',
    });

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

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: 'no-cache',
    });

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
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      } else {
        setLocationForBounds(null);
      }
      setLocation(location);
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    (async () => {
      const userId: any = await AsyncStorage.getItem('USER_ID');
      const selectedLanguage = await AsyncStorage.getItem('Language');
      if (userId) {
        setUserID(userId);
        userTracks({ variables: { userId } });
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

  const handlePress = () => {
    analytics.track('navigation - programs options');
    Segment.track('navigation - programs options');
    navigation.replace('ProgramSelection');
  };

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
      setProgramTrackEntered(true);
      setLoadingTrack(false);
      if (completeData?.length <= 0) {
        navigation.replace('PathOnboarding', { Previous_Screen: 'LAWin' });
      }
    }
  }, [data, loading, objectTypeData]);
  return (
    <View style={styles.main}>
      <View style={styles.background} />
      <PathTabBar>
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
              return <MorePathTab />;
            default:
          }
        }}
      </PathTabBar>
    </View>
  );
};
export default PathDiscoverScreen;
