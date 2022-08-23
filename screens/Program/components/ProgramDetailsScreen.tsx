import React, { useEffect } from 'react';
import { ScrollView, Image, View } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import Button from 'components/Button';
import { analytics } from 'services/analytics';
import * as Notifications from 'expo-notifications';
import RegularText from 'components/RegularText';
import Header from 'components/Header';
import Markdown from 'react-native-markdown-renderer';
import { useSegment } from 'hooks/useSegment';
import { ActivityIndicator } from 'react-native-paper';
import { useLazyQuery, useMutation } from '@apollo/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';

import {
  ADD_USER_TO_PROGRAM,
  ADD_GROUP_MEMBERSHIP,
  GET_USER_PROGRAM_TRACKS,
} from 'modules/Program';
import { CREATE_MEMBERSHIP_MUTATION } from 'modules/Actions';
import { mdStyles, styles } from './styles';

const ProgramDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const Data = route?.params?.param;
  const GroupsData = route?.params?.GroupsData;
  const { Segment } = useSegment();
  const [UserID, setUserID] = React.useState(null);
  const [alreadyEnrolled, setAlreadyEnrolled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [groupId, setGroupId] = React.useState(null);
  const [disabledMe, setDisabledMe] = React.useState(true);

  const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM, {});

  const [createGroupMembership] = useMutation(ADD_GROUP_MEMBERSHIP, {});

  // const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);

  React.useEffect(() => {
    if (GroupsData?.groups?.nodes?.length > 0 && Data?.trackGroups?.nodes?.length > 0) {
      const data = Data?.trackGroups?.nodes?.find((item) =>
        GroupsData?.groups?.nodes?.find((value) => item?.group?.id === value?.id)
      );

      setGroupId(data?.group?.id);
    }
  }, [GroupsData]);

  const [GetUSerTrackQuery, { data: trackData, loading: trackLoading, error: trackError }] =
    useLazyQuery(GET_USER_PROGRAM_TRACKS, {
      fetchPolicy: 'network-only',
    });

  React.useEffect(() => {
    (async () => {
      const userId: any = await AsyncStorage.getItem('USER_ID');
      if (userId) {
        setUserID(userId);
        GetUSerTrackQuery({
          variables: { trackId: Data?.id },
        });
      }
    })();
  }, [Data]);

  React.useEffect(() => {
    if (trackData) {
      const alreadyEnroll = trackData?.userTracks?.nodes?.find((item) => item?.userId === UserID);
      if (alreadyEnroll) {
        setDisabledMe(false);
        setAlreadyEnrolled(true);
      } else {
        setDisabledMe(false);
        setAlreadyEnrolled(false);
      }
    }
  }, [trackData]);

  const handleGetStarted = async () => {
    setLoading(true);
    setDisabledMe(false);
    analytics.track('onboarding - complete');
    Segment.track('onboarding - complete');
    if (alreadyEnrolled) {
      setLoading(false);
      navigation.navigate('Root');
    } else {
      createUserMembershipFortrack({
        variables: { trackId: Data?.id, userId: UserID },
      })
        .then((response) => {
          if (groupId) {
            createGroupMembership({
              variables: { userId: UserID, groupId },
            }).then((res) => console.log('sdsdsdsdsdsddss', res));
          }
          // createMembership({
          //   variables: {
          //     actorId: UserID,
          //     entityId: Data?.ownerId,
          //   }});
          setLoading(false);
          setDisabledMe(false);
          analytics.track('program - membership', {
            $track_name: Data?.localeStrings?.name,
          });
          Segment.trackWithProperties('program - membership', {
            $track_name: Data?.localeStrings?.name,
          });
          navigation.navigate('ProgramCongrats', { data: Data });
        })
        .catch((error) => {
          setLoading(false);
          setDisabledMe(false);
        });
    }
    NotificationPermision();
  };

  const NotificationPermision = async () => {
    const permission = await Notifications.requestPermissionsAsync();
    if (permission?.status === 'granted') {
      analytics.people_set({ $notifcations_preferences: 'yes' });
      analytics.track('notifications preferences', { 'notifcations settings': 'yes' });
      Segment.trackWithProperties('notifications preferences', {
        'notifcations settings': 'yes',
      });
      Segment.identifyWithTraits('notifications preferences', {
        'notifcations settings': 'yes',
      });
    } else if (permission?.status === 'denied') {
      analytics.people_set({ $notifcations_preferences: 'no' });
      analytics.track('notifications preferences', { 'notifcations settings': 'no' });
      Segment.trackWithProperties('notifications preferences', {
        'notifcations settings': 'no',
      });
      Segment.identifyWithTraits('notifications preferences', {
        'notifcations settings': 'yes',
      });
    }
  };

  useEffect(() => {
    analytics.track('splash screen');
    Segment.track('splash screen');
  }, []);
  return (
    <View style={styles.detailContainer}>
      <Header
        showBackButton
        title={Data?.localeStrings?.name}
        titleStyle={[styles.detailHeader, Typography.HeadingMedium]}
      />
      <RegularText style={[styles.detailSubTitle, Typography.Label]}>
        {LanguageTranslation('WITH', language[0])} {Data?.owner?.displayName}
      </RegularText>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.detailModalContant}>
        <View style={[{ alignItems: 'center' }, styles.detailImage]}>
          <ActivityIndicator
            style={[{ position: 'absolute' }, styles.detailImage]}
            color={Colors.boldGreenGround}
            size={'small'}
          />
          <Image style={styles.detailImage} resizeMode="cover" source={{ uri: Data?.photo?.url }} />
        </View>
        <Markdown style={mdStyles}>{Data?.localeStrings?.richDescription ?? 'undefined'}</Markdown>
        <View style={styles.detailButtonContainer}>
          {!loading ? (
            <Button
              style={styles.detailButton}
              disabled={disabledMe}
              labelStyle={{ color: Colors.primaryGround900 }}
              label={`CHOOSE ${Data?.localeStrings?.name}`}
              onPress={handleGetStarted}
            />
          ) : (
            <ActivityIndicator color={Colors.lightGreen} size="small" />
          )}
        </View>
      </ScrollView>
    </View>
  );
};
export default ProgramDetailsScreen;
