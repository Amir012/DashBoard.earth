import React, { useState } from 'react';
import { ScrollView, Image, View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Typography from 'constants/Typography';
import Approve from 'assets/svg/approve.svg';
import ApproveShort from 'assets/svg/shortApprove.svg';
import Reject from 'assets/svg/reject.svg';
import RejectShort from 'assets/svg/rejectShort.svg';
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
import { analytics } from 'services/analytics';
import { CURRENT_USER_DATA } from 'modules/Auth';
import { useSegment } from 'hooks/useSegment';
import Colors from 'constants/Colors';
import Button from 'components/Button';

const LeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const data = route.params.params;
  const trackName = route?.params?.trackName;
  const groupName = route?.params?.groupName;
  const actionTitle = route?.params?.actionTitle;
  const userActionId = route?.params?.params?.userActionId;
  const userName = route?.params?.params?.user?.displayName;
  const language = useRecoilState(LanguageData);
  const [btnView, setBtnView] = useState('');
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
      navigation.navigate('LeaderActionFormScreen');
      // await approveLocaleAction({
      //   variables: { userActionId: data?.userActionId },
      //   refetchQueries: [
      //     GET_PROGRAM_TRACK_ACTIONS,
      //     GET_NEED_TO_VERIFY_ACTIONS,
      //     GET_PROGRAM_ACTION_IN_PROGRESS,
      //     GET_PROGRAM_MEMBERS,
      //   ],
      // })
      //   .then((response) => {
      //     handleAnalytics('Approve', response);
      //     navigation.navigate('LeaderActionResponse', { params: status });
      //   })
      //   .catch((error) => {
      //     console.log('Approve Error : ', error);
      //   });
    } else {
      navigation.navigate('LeaderActionFormScreen');
      // await rejectLocaleAction({
      //   variables: { userActionId: data?.userActionId },
      //   refetchQueries: [
      //     GET_PROGRAM_TRACK_ACTIONS,
      //     GET_NEED_TO_VERIFY_ACTIONS,
      //     GET_PROGRAM_ACTION_IN_PROGRESS,
      //     GET_PROGRAM_MEMBERS,
      //   ],
      // })
      //   .then((response) => {
      //     handleAnalytics('Reject', response);
      //     navigation.navigate('LeaderActionResponse', { params: status });
      //   })
      //   .catch((error) => {
      //     console.log('Reject Error : ', error);
      //   });
    }
  };
  return (
    <View style={styles.leaderContainer}>
      <View
        style={{
          height: 40,
          backgroundColor: Colors.newGroundGreen,
          width: '100%',
        }}
      />
      <Image
        source={require('../../assets/images/leaderHeader.png')}
        style={styles.leaderbackImg}
      />
      <View style={styles.leaderActionRowView}>
        <TouchableOpacity
          style={{ alignSelf: 'flex-start' }}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name='chevron-back-outline'
            size={30}
            color={Colors.warmNaturalType}
          />
        </TouchableOpacity>
        <Text style={styles.leaderResidentText}>{'Resident Name'}</Text>
      </View>
      <ScrollView
        style={{ flexGrow: 1, marginTop: 7 }}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Text style={styles.leaderTitle}>{'Plant a Tree'}</Text>
        <Text style={styles.leaderSubTitle}>
          {
            'Verify item submission intructionsLorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat.'
          }
        </Text>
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
        {btnView === '' ? (
          <View style={styles.leaderButtonViewOne}>
            <View
              style={{
                width: '50%',
                alignSelf: 'center',
              }}
            >
              <TouchableOpacity
                style={{ alignSelf: 'flex-start' }}
                onPress={() => handleNavigation('Success')}
              >
                <View style={{ alignSelf: 'center' }}>
                  <Approve />
                </View>
                <Text style={[styles.leaderBtnText, Typography.BodyText]}>
                  {LanguageTranslation('APPROVE', language[0])}
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                width: '50%',
                alignSelf: 'center',
              }}
            >
              <TouchableOpacity
                style={{ alignSelf: 'flex-end' }}
                onPress={() => handleNavigation('Reject')}
              >
                <View style={{ alignSelf: 'center' }}>
                  <Reject />
                </View>
                <Text style={[styles.leaderBtnText, Typography.BodyText]}>
                  {LanguageTranslation('REJECT', language[0])}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </ScrollView>
      {btnView === 'Approve' ? (
        <View style={styles.leaderApproveView}>
          <View style={styles.leaderApproveRowView}>
            <ApproveShort />
            <Text style={styles.leaderApproveHeading}>
              {'Item has been approved by [Name Name]'}
            </Text>
          </View>
          <Button label='Next Item' style={styles.leaderApproveBtn} />
          <TouchableOpacity
            style={{ alignSelf: 'center' }}
            onPress={() => setBtnView('')}
          >
            <Text style={styles.leaderApproveReturnBtn}>
              {'< Return to action page'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : btnView === 'Reject' ? (
        <View style={styles.leaderApproveView}>
          <View style={styles.leaderApproveRowView}>
            <RejectShort />
            <Text style={styles.leaderApproveHeading}>
              {'Item has been Rejected by [Name Name]'}
            </Text>
          </View>
          <Button label='Next Item' style={styles.leaderApproveBtn} />
          <TouchableOpacity
            style={{ alignSelf: 'center' }}
            onPress={() => setBtnView('')}
          >
            <Text style={styles.leaderApproveReturnBtn}>
              {'< Return to action page'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
};
export default LeaderActionScreen;
