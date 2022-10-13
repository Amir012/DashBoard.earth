import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View, Text,BackHandler, } from 'react-native';
import { styles } from './styles';
import Typography from 'constants/Typography';
import ProgramActionCard from './components/ProgramActionCard';
import Screen from 'components/Screen';
import Button from 'components/Button';
import { ActivityIndicator } from 'react-native-paper';
import Colors from 'constants/Colors';
import { analytics } from 'services/analytics';
import { useFocusEffect } from '@react-navigation/native';
import {
  GET_LANGUAGE_VARIABLES,
  GET_TRACK_TYPES,
  GET_OBJECT_TYPES,
  USER_LOCATION_TYPE,
  GET_TRACK_NAME,
  GET_USER_TRACKS,
} from 'modules/Actions';
import {
  useRecoilState,
  useRecoilValue,
  useResetRecoilState,
  useSetRecoilState,
} from 'recoil';
import {
  deepLinkModal,
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  ObjectTypeData,
  TrackId,
  TrackTypeData,
  UserSavedBounds,
} from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import ProgramEmptyActionCard from './components/ProgramActionEmptyCard';
import { useApolloClient, useLazyQuery, useQuery } from '@apollo/client';
import {
  GET_PROGRAM_DISCOVERY_TRACKS,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  GET_USER_MEMBERSHIP,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from 'modules/Program';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  BranchParamsList,
  hasBranchDeepLink,
  LoggedInUserId,
  UserSavedLocation,
} from '../../services/state';
import { ParamList } from 'navigation/tabs/types';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { MatureTreeRecuringCA } from 'screens/ProgramsDetailView/components/subComponents/RecurringCareAction';
import { getRecurringDay } from 'screens/ProgramsDetailView/components/subComponents/DateDisplay';
import { useSegment } from 'hooks/useSegment';
import { ACCESS_TOKEN } from 'services/storage';
import { IS_LOGGED_IN } from 'modules/Auth';

interface Props {
  route: RouteProp<ParamList, 'ProgramDiscoverScreen'>;
  navigation: StackNavigationProp<ParamList, 'ProgramDiscoverScreen'>;
}
const ProgramDiscoverScreen: React.FC<Props> = ({ navigation, route }) => {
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
  const mainScreen = LanguageTranslation('PROGRAMS', language[0]);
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

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [])
  );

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
        navigation.replace('ProgramSelection', { Previous_Screen: 'LAWin' });
      }
    }
  }, [data, loading, objectTypeData]);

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
                    navigation.replace('ProgramSelection');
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
                      navigation.replace('ProgramSelection');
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
                    navigation.replace('ProgramSelection');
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
          navigation.replace('ProgramSelection');
        }
      })();
    }
  }, [data, userTracksData, trackNameData, programTrackEntered]);

  return (
    <Screen style={styles.container}>
      {!loadingNextScreen ? (
        <>
          <Text style={[styles.header, Typography.HeadingMedium]}>
            {LanguageTranslation('MY_PROGRAMS', language[0])}
          </Text>
          {loadingTrack ? (
            <ActivityIndicator
              style={{ flex: 1 }}
              color={Colors.black}
              size={'small'}
            />
          ) : (
            <ScrollView
              contentContainerStyle={styles.scroll}
              showsVerticalScrollIndicator={false}
            >
              {programTrackList?.length > 0 ? (
                <View style={{ marginTop: 10 }}>
                  {programTrackList?.map((item, i) => {
                    return (
                      <ProgramActionCard item={item} navigation={navigation} />
                    );
                  })}
                </View>
              ) : (
                <ProgramEmptyActionCard navigation={navigation} />
              )}
              <Button
                onPress={() => handlePress()}
                style={styles.btn}
                label={LanguageTranslation(
                  'GO_TO_MAIN_PROGRAM_LIST',
                  language[0]
                )}
                labelStyle={Typography.ButtonCopy}
              />
            </ScrollView>
          )}
        </>
      ) : null}
    </Screen>
  );
};
export default ProgramDiscoverScreen;
