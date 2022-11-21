import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import Typography from 'constants/Typography';
import { useLazyQuery, useQuery } from '@apollo/client';
import {
  GET_PROGRAM_TRACKS,
  GET_GROUPS,
  GET_USER_LOCATION,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
  GET_SINGLE_TRACK_NAME,
  GET_SINGLE_ACTION_NAME,
} from 'modules/Program';
import BackBold from 'assets/svg/BackBold.svg';
import Colors from 'constants/Colors';
import { ActivityIndicator } from 'react-native-paper';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import {
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  ObjectTypeData,
  UserSavedLocation,
  LoggedInUserId,
  TrackTypeData,
  UserSavedBounds,
  BranchParamsList,
  hasBranchDeepLink,
  LoggedInUserEmail,
} from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { analytics } from 'services/analytics';
import Screen from 'components/Screen';
import ProgramActionCard from './components/ProgramActionCard';
import { styles } from './styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSegment } from 'hooks/useSegment';
import Modal from 'react-native-modal';
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from 'modules/Actions';
import Button from 'components/Button';

const ProgramScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const localeLeader = useRecoilState(LocaleLedaerData);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const setLanguageData = useSetRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocaleLeader = useSetRecoilState(LocaleLedaerData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const ParamsList = useRecoilValue(BranchParamsList);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const [selectionModal, setSelectionModal] = useState(false);

  const { Segment } = useSegment();
  const [programsList, setProgramsList] = useState([]);
  const [loadingTrack, setLoadingTrack] = useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);

  const handleNavigation = (item) => {
    analytics.track('navigation - programs preview', {
      track_name: item?.localeStrings?.name,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: 'navigation - programs preview', data: {
        track_name: item?.localeStrings?.name,
      }
    });
    // Segment?.cio?.identify(loggedInUserId, {
    //   track_name: item?.localeStrings?.name,
    //   email: loggedInUserEmail
    // });
    navigation.navigate('ProgramDetailScreen', { param: item, GroupsData });
  };

  const [getProgramtracks, { data, loading }] = useLazyQuery(
    GET_PROGRAM_TRACKS,
    {
      fetchPolicy: 'no-cache',
    }
  );


  const [getGroups, { data: GroupsData }] = useLazyQuery(GET_GROUPS, {
    fetchPolicy: 'no-cache',
  });

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: 'no-cache',
    }
  );

  const {
    data: currentuserlocalLeaderData,
    loading: currentuserlocalLeaderLoading,
    error: currentuserlocalLeaderError,
  } = useQuery(IS_CURRENT_USER_MEMBER_OF_ANY_GROUP, {
    variables: { userId: loggedInUserId },
    fetchPolicy: 'network-only',
  });

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
    {
      fetchPolicy: 'no-cache',
    }
  );

  const [getActionName, { data: singleActiondata }] = useLazyQuery(
    GET_SINGLE_ACTION_NAME,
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

  const { data: objectTypeData, loading: objectTypeLoading } = useQuery(
    GET_OBJECT_TYPES,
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

  useEffect(() => {
    setUserID(loggedInUserId);
    (async () => {
      const selectedLanguage = await AsyncStorage.getItem('Language');
      if (selectedLanguage) {
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
    })();
  }, []);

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

  React.useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeData?.userLocationTypes?.nodes);
    }
  }, [locationTypeData, locationTypeLoading]);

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
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      }
      getProgramtracks({
        variables: {
          userId: loggedInUserId,
          location: {
            type: 'Point',
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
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
    if (!loading && data) {
      data?.tracks?.nodes?.filter((item) => array.push(item));
      data?.boundsTrack?.nodes?.filter((item) => {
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
          data?.TrackWithoutFilter?.nodes?.map((item) => {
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
  }, [data, loading]);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        let trackIdIS = ParamsList?.trackId;
        if (trackIdIS) {
          await getTrackName({ variables: { trackId: trackIdIS } });
          await getActionName({
            variables: { actionId: ParamsList?.actionId },
          });
        }
      })();
    }
  }, [ParamsList]);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      analytics.identify(loggedInUserId);
      if (ParamsList?.trackId) {
        if (programsList?.length > 0) {
          const ProgramData = programsList?.find(
            (item) => item?.id == ParamsList?.trackId
          );
          if (ProgramData) {
            navigation.navigate('ProgramDetailScreen', {
              param: ProgramData,
              GroupsData,
              deepLink: true,
            });
          } else {
            if (route?.params?.key) {
              analytics.track(
                'deep linking - taken through onboarding to unavailable path message',
                {
                  trackName: singleTrackdata?.track?.name,
                  actionName: singleActiondata?.action?.title,
                }
              );
              Segment?.cio?.track(loggedInUserId, {
                name: 'deep linking - taken through onboarding to unavailable path message',
                data: {
                  trackName: singleTrackdata?.track?.name,
                  actionName: singleActiondata?.action?.title,
                }
              });
            } else {
              analytics.track('deep linking - unavailable path message', {
                trackName: singleTrackdata?.track?.name,
                actionName: singleActiondata?.action?.title,
              });
              Segment?.cio?.track(loggedInUserId, {
                name: 'deep linking - unavailable path message',
                data: {
                  trackName: singleTrackdata?.track?.name,
                  actionName: singleActiondata?.action?.title,
                }
              });
            }
            SetBranchDeepLink(true);
            setSelectionModal(true);
          }
        }
      }
    }
  }, [programsList]);

  return (
    <Screen
      style={{
        paddingTop: 40,
        paddingBottom: 15,
        backgroundColor: Colors.waterGreen,
      }}
    >
      <ScrollView style={styles.programMain}>
        {route?.params?.Previous_Screen === 'LAWin' ? null : (
          <TouchableOpacity
            style={styles.programBackButton}
            onPress={() => navigation.navigate('Root')}
          >
            <BackBold width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
        )}
        <Text style={[styles.programHeaderTitle, Typography.HeadingMedium]}>
          {LanguageTranslation('PROGRAMS', language[0])}
        </Text>
        {loadingTrack ? (
          <ActivityIndicator
            style={styles.indicator}
            color={Colors.black}
            size={'small'}
          />
        ) : (
          <View style={styles.programContainer}>
            {programsList.length > 0 ? (
              <View>
                {programsList?.map((item) => {
                  return (
                    <ProgramActionCard
                      screenName={'programSelection'}
                      item={item}
                      onPress={() => handleNavigation(item)}
                    />
                  );
                })}
              </View>
            ) : null}
          </View>
        )}
        <Modal isVisible={selectionModal}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              {
                'We’re sorry, this path is not available in your area. Please choose another path where you live.'
              }
            </Text>
            <Button
              label='browse paths'
              style={styles.modalBtn}
              onPress={() => setSelectionModal(false)}
            />
          </View>
        </Modal>
      </ScrollView>
    </Screen>
  );
};
export default ProgramScreen;
