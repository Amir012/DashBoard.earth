import React, { useEffect, useState } from 'react';
import { ScrollView, Image, View, TouchableOpacity, Text } from 'react-native';
import { default as ProgressImage } from 'react-native-image-progress';
import { Ionicons } from '@expo/vector-icons';
import Typography from 'constants/Typography';
import Approve from 'assets/svg/approve.svg';
import ApproveShort from 'assets/svg/shortApprove.svg';
import Reject from 'assets/svg/reject.svg';
import RejectShort from 'assets/svg/rejectShort.svg';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { ActivityIndicator } from 'react-native-paper';
import { styles } from './styles';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import {
  CREATE_USER_ACTION_ITEM_VERIFICATION,
  GET_NEED_TO_VERIFY_ACTIONS,
} from 'modules/Program';
import { useMutation, useQuery } from '@apollo/client';
import { CURRENT_USER_DATA } from 'modules/Auth';
import Input from 'components/Input';

interface Props {
  navigation: any;
  route: any
}

const LeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const [stepDataValue, setStepDataValue] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const { stepData, allStepsData, actionRecord, groupId, trackId, actionData } =
    route?.params;
  const [allSteps, setAllStepsData] = useState(allStepsData);
  const [formDataEnabled, setFormDataEnabled] = useState(false);

  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    analyticsCall('action item verification started', stepData);
  }, [stepData])

  const analyticsCall = (string: any, stepDataResult: any) => {
    analytics.track(string, {
      $action_title: stepDataResult?.action?.localeStrings?.title || '',
      $action_item_title: stepDataResult?.actionItem?.localeStrings?.callToAction || '',
      $track_name: actionData?.track?.localeStrings?.name || ''
    });
    Segment?.cio?.track(loggedInUserId, {
      name: string, data: {
        $action_title: stepDataResult?.action?.localeStrings?.title || '',
        $action_item_title: stepDataResult?.actionItem?.localeStrings?.callToAction || '',
        $track_name: actionData?.track?.localeStrings?.name || ''
      }
    });
  }

  useEffect(() => {
    if (stepDataValue) {
      if (stepDataValue?.actionItem?.itemType?.slug === 'form') {
        setFormDataEnabled(true);
      } else {
        setFormDataEnabled(false);
      }
    }
  }, [stepDataValue]);

  useEffect(() => {
    if (userData) {
      setUserName(userData?.getCurrentUser?.displayName);
    }
  }, [userData]);

  const handleBackNavigation = () => {
    navigation.navigate('ProgramLeaderActionScreen', {
      actionRecord,
      trackId,
      groupId,
    });
  };

  const setNextItem = (itemValue: any, string: any, indexZero: any) => {
    setBtnView('');
    if (string === 'next') {
      const stepIndex = allSteps?.findIndex(
        (item: any) => item?.id === itemValue?.id
      );
      let stepDataIs = allSteps?.find(
        (item: any) => item?.id === allSteps[stepIndex + 1]?.id
      );
      if (indexZero) {
        stepDataIs = allSteps?.find((item: any) => item?.id === allSteps[0]?.id);
      }
      if (stepDataIs?.verified === stepDataIs?.rejected) {
        if (allSteps.length > stepIndex + 1) {
          setStepDataValue(stepDataIs);
        } else {
          setNextItem(allSteps[0], 'next', true);
        }
      } else {
        const totalComplete = allSteps?.filter(
          (item: any) => item?.verified !== item?.rejected
        );
        if (totalComplete?.length === allSteps?.length) {
          handleBackNavigation();
        } else {
          setNextItem(stepDataIs, 'next', false);
        }
      }
    } else {
      const stepDataIs = allSteps?.find((item: any) => item?.id === itemValue?.id);
      setStepDataValue(stepDataIs);
    }
  };

  useEffect(() => {
    if (allStepsData) {
      setNextItem(stepData, '', false);
    }
  }, [allStepsData]);

  const language = useRecoilState(LanguageData);
  const [btnView, setBtnView] = useState('');
  const [approveLocaleAction] = useMutation(
    CREATE_USER_ACTION_ITEM_VERIFICATION
  );

  const handleNavigation = async (status: string) => {
    setLoading(true);
    if (status === 'Success') {
      await approveLocaleAction({
        variables: {
          userActionItemId: stepDataValue?.id,
          verified: true,
          reject: false,
        },
        refetchQueries: [GET_NEED_TO_VERIFY_ACTIONS],
      });
      analyticsCall('action item verification approved', stepDataValue);
      let dataIs = allSteps;
      let updateAllsteps = allSteps?.findIndex(
        (item: any) => item?.id === stepDataValue?.id
      );
      dataIs[updateAllsteps] = {
        ...stepDataValue,
        verified: true,
        rejected: false,
      };
      setAllStepsData([...dataIs]);
      setLoading(false);
      setBtnView('Approve');
    } else {
      await approveLocaleAction({
        variables: {
          userActionItemId: stepDataValue?.id,
          verified: false,
          reject: true,
        },
        refetchQueries: [GET_NEED_TO_VERIFY_ACTIONS],
      });
      analyticsCall('action item verification rejected', stepDataValue);
      let dataIs = allSteps;
      let updateAllsteps = allSteps?.findIndex(
        (item: any) => item?.id === stepDataValue?.id
      );
      dataIs[updateAllsteps] = {
        ...stepDataValue,
        verified: false,
        rejected: true,
      };
      setAllStepsData([...dataIs]);
      setLoading(false);
      setBtnView('Reject');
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
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <ScrollView
          style={{ flexGrow: 1, marginTop: 7 }}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <Text style={styles.leaderTitle}>
            {stepDataValue?.actionItem?.localeStrings?.callToAction}
          </Text>
          <Text style={styles.leaderSubTitle}>
            {stepDataValue?.actionItem?.localeStrings?.notificationText}
          </Text>
          {formDataEnabled ? (
            <>
              {stepDataValue?.userForms?.nodes[0]?.userAnswers?.nodes?.map(
                (item: any) => {
                  return (
                    <View key={item?.id}>
                      <Input
                        label={item?.question?.localeStrings?.label}
                        inputStyle={styles.input}
                        value={item?.text}
                        editable={false}
                      />
                    </View>
                  );
                }
              )}
            </>
          ) : (
            <View>
              <ProgressImage
                renderIndicator={() => (
                  <ActivityIndicator color={Colors.boldGreenGround} />
                )}
                style={styles.leaderImg}
                source={{ uri: stepDataValue?.image?.url }}
                borderRadius={15}
              />
            </View>
          )}
        </ScrollView>

        <View>
          {btnView === 'Approve' ? (
            <View style={styles.leaderApproveView}>
              <View style={styles.leaderApproveRowView}>
                <ApproveShort />
                <Text style={styles.leaderApproveHeading}>
                  {`Item has been approved by \n${userName}`}
                </Text>
              </View>
              <Button
                onPress={() => setNextItem(stepDataValue, 'next', false)}
                label='Next Item'
                style={styles.leaderApproveBtn}
              />
              <TouchableOpacity
                style={{ alignSelf: 'center' }}
                onPress={() => handleBackNavigation()}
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
                  {`Item has been Rejected by \n${userName}`}
                </Text>
              </View>
              <Button
                onPress={() => setNextItem(stepDataValue, 'next', false)}
                label='Next Item'
                style={styles.leaderApproveBtn}
              />
              <TouchableOpacity
                style={{ alignSelf: 'center' }}
                onPress={() => handleBackNavigation()}
              >
                <Text style={styles.leaderApproveReturnBtn}>
                  {'< Return to action page'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {loading ? (
                <ActivityIndicator
                  style={styles.leaderLoadingState}
                  color={Colors.boldGreenGround}
                />
              ) : (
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
              )}
            </>
          )}
        </View>
      </View>
      <Image
        source={require('../../assets/images/leaderHeader.png')}
        style={styles.leaderbackImg}
      />
      <View style={styles.leaderActionRowViewOne}>
        <TouchableOpacity
          style={{ alignSelf: 'flex-start' }}
          onPress={() => handleBackNavigation()}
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
    </View>
  );
};
export default LeaderActionScreen;
