import React from 'react';
import { ScrollView, Image, View, TouchableOpacity, Text } from 'react-native';
import Typography from 'constants/Typography';
import Cross from 'assets/svg/cross.svg';
import Approve from 'assets/svg/approve.svg';
import Reject from 'assets/svg/reject.svg';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { ActivityIndicator } from 'react-native-paper';
import { useMutation, useQuery } from '@apollo/client';
import {
  APPROVE_LOCALE_ACTION,
  GET_NEED_TO_VERIFY_ACTIONS,
  GET_PROGRAM_ACTION_IN_PROGRESS,
  GET_PROGRAM_MEMBERS,
  GET_PROGRAM_TRACK_ACTIONS,
  REJECT_LOCALE_ACTION,
} from 'modules/Program';
import { styles } from './styles';
import { DaysDifference } from 'utils/DaysDifference';
import { DisplayNameProfile } from 'utils/DisplayNameProfile';
import { analytics } from 'services/analytics';
import { CURRENT_USER_DATA } from 'modules/Auth';
import { useSegment } from 'hooks/useSegment';

const LeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const data = route.params.params;
  const trackName = route?.params?.trackName;
  const groupName = route?.params?.groupName;
  const actionTitle = route?.params?.actionTitle;
  const userActionId = route?.params?.params?.userActionId;
  const userName = route?.params?.params?.user?.displayName;
  const language = useRecoilState(LanguageData);
  const daysAgo = LanguageTranslation('DAYS_AGO', language[0]);
  const { Segment } = useSegment();

  const [approveLocaleAction] = useMutation(APPROVE_LOCALE_ACTION);
  const [rejectLocaleAction] = useMutation(REJECT_LOCALE_ACTION);
  const { data: userData } = useQuery(CURRENT_USER_DATA);

  const handleAnalytics = (verificationStatus, response) => {
    const userActionVerificationId =
      response?.data?.createUserActionVerification?.userActionVerification?.id;
    analytics.track('action verification', {
      trackName,
      groupName,
      actionTitle,
      userActionId,
      verificationStatus: verificationStatus,
      userName,
      verifierUserName: userData?.getCurrentUser?.displayName,
      userActionVerificationId,
    });
    Segment.trackWithProperties('action verification', {
      trackName,
      groupName,
      actionTitle,
      userActionId,
      verificationStatus: verificationStatus,
      userName,
      verifierUserName: userData?.getCurrentUser?.displayName,
      userActionVerificationId,
    });
  };

  const handleNavigation = async (status: string) => {
    if (status === 'Success') {
      await approveLocaleAction({
        variables: { userActionId: data?.userActionId },
        refetchQueries: [
          GET_PROGRAM_TRACK_ACTIONS,
          GET_NEED_TO_VERIFY_ACTIONS,
          GET_PROGRAM_ACTION_IN_PROGRESS,
          GET_PROGRAM_MEMBERS,
        ],
      })
        .then((response) => {
          handleAnalytics('Approve', response);
          navigation.navigate('LeaderActionResponse', { params: status });
        })
        .catch((error) => {
          console.log('Approve Error : ', error);
        });
    } else {
      await rejectLocaleAction({
        variables: { userActionId: data?.userActionId },
        refetchQueries: [
          GET_PROGRAM_TRACK_ACTIONS,
          GET_NEED_TO_VERIFY_ACTIONS,
          GET_PROGRAM_ACTION_IN_PROGRESS,
          GET_PROGRAM_MEMBERS,
        ],
      })
        .then((response) => {
          handleAnalytics('Reject', response);
          navigation.navigate('LeaderActionResponse', { params: status });
        })
        .catch((error) => {
          console.log('Reject Error : ', error);
        });
    }
  };
  return (
    <View style={styles.leaderContainer}>
      <TouchableOpacity
        style={styles.leaderBackButton}
        onPress={() => navigation.pop()}
      >
        <Cross />
      </TouchableOpacity>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.leaderTitle, Typography.HeadingMedium]}>
          {LanguageTranslation('REVIEW_ACTION', language[0])}
        </Text>
        <Text style={[styles.leaderSubTitle, Typography.Bodyregular]}>
          {LanguageTranslation('REVIEW_ACTION_INTRO', language[0])}
        </Text>
        <View style={styles.leaderRow}>
          {data?.user?.profilePicture?.url ? (
            <Image
              style={styles.leaderProfileImg}
              source={{ uri: data?.user?.profilePicture?.url }}
            />
          ) : (
            <View style={[styles.leaderView]}>
              <Text style={[styles.leaderText, Typography.HeadingSmall]}>
                {DisplayNameProfile(data?.user)}
              </Text>
            </View>
          )}
          <View style={styles.leaderUserInfoContainer}>
            <Text style={[styles.leaderUserName, Typography.HeadingSmall]}>
              {data?.user?.displayName}
            </Text>
            <Text
              style={[styles.leaderDescription, Typography.Timestamp]}
              numberOfLines={2}
            >
              {`${data?.action?.localeStrings?.title} ${DaysDifference(
                data
              )}${daysAgo.replace('(X)', '')}`}
            </Text>
          </View>
        </View>
        <View>
          <ActivityIndicator
            style={styles.leaderIndicator}
            color={'black'}
            size={'small'}
          />
          <Image
            style={styles.leaderImg}
            resizeMode='cover'
            source={{
              uri: data?.image ? data?.image?.url : data?.action?.photo?.url,
            }}
          />
        </View>
        <Text style={[styles.leaderDes, Typography.Bodyregular]}>
          {data?.action?.localeStrings?.notificationText}
        </Text>
        <View style={styles.leaderButtonView}>
          <View style={{ width: '30%', alignSelf: 'center' }}>
            <TouchableOpacity
              style={{ alignSelf: 'center' }}
              onPress={() => handleNavigation('Success')}
            >
              <Approve />
              <Text style={[styles.leaderBtnText, Typography.Timestamp]}>
                {LanguageTranslation('APPROVE', language[0])}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ width: '30%' }}>
            <TouchableOpacity
              style={{ alignSelf: 'center' }}
              onPress={() => handleNavigation('Reject')}
            >
              <Reject />
              <Text style={[styles.leaderBtnText, Typography.Timestamp]}>
                {LanguageTranslation('REJECT', language[0])}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
export default LeaderActionScreen;
