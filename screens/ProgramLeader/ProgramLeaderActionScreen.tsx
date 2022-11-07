import React, { useEffect, useState } from 'react';
import { ScrollView, Image, View, Text, TouchableOpacity } from 'react-native';
import { default as ProgressImage } from 'react-native-image-progress';
import Markdown from 'react-native-markdown-renderer';
import { RouteProp, useFocusEffect } from '@react-navigation/native';
import { ParamList } from 'navigation/tabs/types';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { ActivityIndicator } from 'react-native-paper';
import { mdStyles, styles } from './styles';
import { _askForCalendarPermissions } from '../ActionScreen/components/CalendarStep';
import Button from 'components/Button';
import RegularText from 'components/RegularText';
import Typography from 'constants/Typography';
import TitleText from 'components/TitleText';
import Step from 'screens/ActionScreen/components/Step';
import LoadingButton from 'components/LoadinButton';
import { useMutation, useQuery } from '@apollo/client';
import {
  CREATE_USER_ACTION_VERIFICATION,
  GET_NEED_TO_VERIFY_ACTIONS,
  GET_PROGRAM_DISCOVERY_TRACKS,
} from 'modules/Program';
import { useRecoilValue } from 'recoil';
import { LoggedInUserId } from 'services/state';
import { GET_USER_NAME } from 'modules/Actions';
interface Props {
  route: RouteProp<ParamList, 'ActionScreen'>;
  navigation: StackNavigationProp<ParamList, 'ActionScreen'>;
}

const ProgramLeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const [loading, setLoading] = useState(false);
  const [rejectedKey, IsRejectedKey] = useState(false);
  const { actionRecord, groupId, trackId, groupName } = route?.params;
  const [actionData, setActionData] = useState();
  const { Segment } = useSegment();
  const [approveUserAction] = useMutation(CREATE_USER_ACTION_VERIFICATION);
  const getUserID = useRecoilValue(LoggedInUserId);

  const { data: verifyData, loading: verifyLoading } = useQuery(
    GET_NEED_TO_VERIFY_ACTIONS,
    {
      variables: { groupId, trackId },
      fetchPolicy: 'network-only',
    }
  );
  const { data: UserInfo } = useQuery(
    GET_USER_NAME, {
    variables: { userId: getUserID },
    fetchPolicy: 'network-only'
  }
  )

  useFocusEffect(
    React.useCallback(() => {
      if (actionData) {
        IsRejectedKey(
          actionData?.userActionItems?.nodes?.find((item) => item?.rejected)
        );
      }
    }, [actionData])
  );

  const handleAnalyticsCall = () => {
    analytics.track('action verification rejected', {
      $action_title: actionData?.action?.localeStrings?.title || '',
      $track_name: actionData?.track?.localeStrings?.name || '',
    });
    Segment.trackWithProperties('action verification rejected', {
      $action_title: actionData?.action?.localeStrings?.title || '',
      $track_name: actionData?.track?.localeStrings?.name || '',
    });
  };

  useEffect(() => {
    if (!verifyLoading && verifyData) {
      let verfiy = [];
      verifyData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes?.map(
        (item) => {
          item?.userActions?.nodes?.map((value) => {
            value?.userActionItems?.nodes?.map((actionValue) => {
              if (actionValue?.actionItem?.selfVerifiable === false) {
                verfiy.push({
                  trackName: value?.track?.name,
                  userActionId: value?.id,
                  ...value,
                });
              }
            });
          });
        }
      );
      let actionDataIs = verfiy?.find(
        (item) => item?.userActionId === actionRecord?.userActionId
      );
      setActionData(actionDataIs);
      IsRejectedKey(
        actionDataIs?.userActionItems?.nodes?.find((item) => item?.rejected)
      );
    }
  }, [verifyData, verifyLoading]);

  const handleActionVerificationAnalytics = (response: any) => {
    analytics.track('action verification', {
      $track_name: actionData?.track?.localeStrings?.name || '',
      $group_Name: groupName,
      $action_Title: actionData?.action?.localeStrings?.title,
      $user_actionId: actionData?.id,
      $user_action_verificationId: response?.data?.createUserActionVerification?.userActionVerification?.id,
      $verification_status: rejectedKey ? false : true,
      $verifier_userName: UserInfo?.user?.displayName || '',
      $submitting_residentId: actionData?.user?.id || '',
      $userName: actionData?.user?.displayName,
    });
    Segment.trackWithProperties('action verification', {
      $track_name: actionData?.track?.localeStrings?.name || '',
      $group_name: groupName,
      $action_Title: actionData?.action?.localeStrings?.title,
      $user_actionId: actionData?.id,
      $user_action_verificationId: response?.data?.createUserActionVerification?.userActionVerification?.id,
      $verification_status: rejectedKey ? false : true,
      $verifier_userName: UserInfo?.user?.displayName || '',
      $submitting_residentId: actionData?.user?.id || '',
      $userName: actionData?.user?.displayName,
    });
  }

  const handlePressComplete = async () => {
    setLoading(true);
    await approveUserAction({
      variables: {
        userActionId: actionData?.id,
        verified: rejectedKey ? false : true,
        reject: rejectedKey ? true : false,
      },
      refetchQueries: [
        GET_NEED_TO_VERIFY_ACTIONS,
        GET_PROGRAM_DISCOVERY_TRACKS,
      ],
    })
      .then((response) => {
        handleActionVerificationAnalytics(response)
        navigation.pop();
        setLoading(false);
      })
      .catch((error) => {
        console.log('Approve Error : ', error);
      });
    if (rejectedKey) {
      handleAnalyticsCall();
    }
  };

  const handlePressStep = (step) => {
    navigation.navigate('LeaderActionScreen', {
      actionRecord,
      groupId,
      trackId,
      allStepsData: getSelfVerifyFalse(),
      stepData: step,
      actionData: actionData,
    });
  };

  const getSelfVerifyFalse = () => {
    let emptyArray = actionData?.userActionItems?.nodes?.filter(
      (item) => item?.actionItem?.selfVerifiable === false
    );
    return emptyArray
  };

  const buttonEnabled = () => {
    let emptyArray = actionData?.userActionItems?.nodes?.filter(
      (item) => item?.actionItem?.selfVerifiable === false
    );
    let totalCount = emptyArray?.filter(
      (item) => item?.verified !== item?.rejected
    );
    return totalCount?.length !== emptyArray?.length;
  };

  return (
    <Screen>
      {verifyLoading ? (
        <ActivityIndicator
          size={'small'}
          style={{ flex: 1 }}
          color={Colors.boldGreenGround}
        />
      ) : (
        <>
          <View
            style={{
              height: 40,
              backgroundColor: Colors.newGroundGreen,
              width: '100%',
            }}
          />
          <View style={{ flex: 1, marginTop: 40 }}>
            <ScrollView
              style={styles.screen}
              contentContainerStyle={styles.screenWrapper}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.actionHeading}>action</Text>
              <Text style={styles.actionTitle}>
                {actionData?.action?.localeStrings?.title}
              </Text>
              <ProgressImage
                renderIndicator={() => (
                  <ActivityIndicator color={Colors.boldGreenGround} />
                )}
                style={styles.image}
                borderRadius={15}
                source={{ uri: actionData?.action?.photo?.url }}
              />
              <RegularText style={styles.source}>
                <TouchableOpacity>
                  <RegularText style={[styles.link, Typography.hyperLink]}>
                    {actionData?.action?.owner
                      ?.organizationProfileByOrganizationId?.localeStrings
                      ?.name ?? undefined}
                  </RegularText>
                </TouchableOpacity>
              </RegularText>
              <View
                style={{
                  padding: 12,
                }}
              />
              <Markdown style={mdStyles}>
                {actionData?.action?.localeStrings?.discoveryDescription ??
                  undefined}
              </Markdown>
              <View
                style={{
                  padding: 12,
                }}
              />
              {actionData?.userActionItems?.nodes?.length > 0 ? (
                <View style={styles.multiStepWrapper}>
                  <TitleText
                    style={[mdStyles.heading2, styles.multiStepCountText]}
                  >
                    Items to Verify
                  </TitleText>
                  {actionData?.userActionItems?.nodes?.map((step) => {
                    if (!step?.actionItem?.selfVerifiable) {
                      return (
                        <>
                          <Step
                            rejected={step?.rejected}
                            key={step?.id}
                            title={
                              step?.actionItem?.localeStrings?.callToAction ||
                              'No description'
                            }
                            timeRequired={step?.actionItem?.timeRequired}
                            onPressItem={() => handlePressStep(step)}
                            isActive={
                              (step?.verified && !step?.rejected) ||
                              (!step?.verified && step?.rejected)
                            }
                          />
                        </>
                      );
                    }
                  })}
                </View>
              ) : null}
              {loading ? (
                <LoadingButton
                  containerStyle={[
                    styles.button,
                    {
                      backgroundColor: rejectedKey
                        ? Colors.milanoRed
                        : Colors.lightGreen,
                    },
                  ]}
                />
              ) : (
                <Button
                  style={[
                    styles.button,
                    {
                      backgroundColor: rejectedKey
                        ? Colors.milanoRed
                        : Colors.lightGreen,
                    },
                  ]}
                  labelStyle={[
                    styles.buttonLabel,
                    {
                      color: rejectedKey ? Colors.white : Colors.black,
                    },
                  ]}
                  type='primary'
                  label={rejectedKey ? 'reject action' : 'approve action'}
                  onPress={() => handlePressComplete()}
                  disabled={buttonEnabled()}
                />
              )}
            </ScrollView>
          </View>
          <Image
            source={require('../../assets/images/leaderHeader.png')}
            style={styles.leaderbackImg}
          />
          <View style={styles.leaderActionRowViewOne}>
            <TouchableOpacity
              style={{ alignSelf: 'flex-start' }}
              onPress={() => navigation.pop()}
            >
              <Ionicons
                name='chevron-back-outline'
                size={30}
                color={Colors.warmNaturalType}
              />
            </TouchableOpacity>
            <Text style={styles.leaderResidentText}>
              {actionData?.user?.displayName}
            </Text>
          </View>
        </>
      )}
    </Screen>
  );
};

export default ProgramLeaderActionScreen;
