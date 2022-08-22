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
import { GET_USER_ACTION_ID } from 'modules/Actions';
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

const LeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const data = route.params.params;
  const trackId = route.params.trackId;
  const groupName = route?.params?.groupName;
  const trackName = route?.params?.trackName;
  const language = useRecoilState(LanguageData);
  const daysAgo = LanguageTranslation('DAYS_AGO', language[0]);

  const [approveLocaleAction] = useMutation(APPROVE_LOCALE_ACTION);
  const [rejectLocaleAction] = useMutation(REJECT_LOCALE_ACTION);

  const handleNavigation = (status: string) => {
    if (status === 'Success') {
      approveLocaleAction({
        variables: { userActionId: data?.userActionId },
        refetchQueries: [
          GET_PROGRAM_TRACK_ACTIONS,
          GET_NEED_TO_VERIFY_ACTIONS,
          GET_PROGRAM_ACTION_IN_PROGRESS,
          GET_PROGRAM_MEMBERS,
        ],
      })
        .then((response) => {
          console.log('Approve Response : ', response);
          navigation.navigate('LeaderActionResponse', { params: status });
        })
        .catch((error) => {
          console.log('Approve Error : ', error);
        });
    } else {
      rejectLocaleAction({
        variables: { userActionId: data?.userActionId },
        refetchQueries: [
          GET_PROGRAM_TRACK_ACTIONS,
          GET_NEED_TO_VERIFY_ACTIONS,
          GET_PROGRAM_ACTION_IN_PROGRESS,
          GET_PROGRAM_MEMBERS,
        ],
      })
        .then((response) => {
          console.log('Reject Response : ', response);
          navigation.navigate('LeaderActionResponse', { params: status });
        })
        .catch((error) => {
          console.log('Reject Error : ', error);
        });
    }
  };
  return (
    <View style={styles.leaderContainer}>
      <TouchableOpacity style={styles.leaderBackButton} onPress={() => navigation.pop()}>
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
            <Text style={[styles.leaderDescription, Typography.Timestamp]} numberOfLines={2}>
              {`${data?.action?.localeStrings?.title} ${DaysDifference(data)}${daysAgo.replace(
                '(X)',
                ''
              )}`}
            </Text>
          </View>
        </View>
        <View>
          <ActivityIndicator style={styles.leaderIndicator} color={'black'} size={'small'} />
          <Image
            style={styles.leaderImg}
            resizeMode="cover"
            source={{ uri: data?.image ? data?.image?.url : data?.action?.photo?.url }}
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
