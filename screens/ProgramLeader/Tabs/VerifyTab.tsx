import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import { default as ProgressImage } from 'react-native-image-progress';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { useNavigation } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native-paper';
import { DisplayNameProfile } from 'utils/DisplayNameProfile';
import { DaysDifference } from 'utils/DaysDifference';
import { styles } from './styles';
import { analytics } from 'services/analytics';
import { useSegment } from '../../../hooks/useSegment';
interface Props {
  trackId: any;
  userData?: any;
  trackName?: string;
  groupId?: string;
  groupName?: string
}

const VerifyTab: React.FC<Props> = ({
  userData,
  trackId,
  trackName,
  groupId,
  groupName,
}) => {
  const { Segment } = useSegment();
  const navigation = useNavigation();
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const daysAgo = LanguageTranslation('DAYS_AGO', language[0]);

  const handlePress = (item: any) => {
    analytics.track('action_verification_opened', {
      track_name: trackName,
      group_name: groupName,
      action_name: item?.action?.name,
      action_title: item?.action?.localeStrings?.title,
      user_action_id: item?.id,
      object_track_name: item?.object?.track?.name || "",
    });
    Segment?.cio?.track(loggedInUserId, {
      name: 'action_verification_opened', data: {
        track_name: trackName,
        group_name: groupName,
        action_name: item?.action?.name,
        action_title: item?.action?.localeStrings?.title,
        user_action_id: item?.id,
        object_track_name: item?.object?.track?.name || "",
      }
    });
    navigation.navigate('ProgramLeaderActionScreen', {
      actionRecord: item,
      trackId,
      groupId,
      groupName,
    });
  };

  const getTotalActionItemCount = (item: any) => {
    let emptyArray = item?.userActionItems?.nodes?.filter(
      (item: any) => item?.actionItem?.selfVerifiable === false
    );
    return emptyArray?.length;
  };

  const getItemVerified = (item: any) => {
    let totalCount = item?.userActionItems?.nodes?.filter(
      (item: any) => item?.verified !== item?.rejected
    );
    return totalCount?.length;
  };

  return (
    <View style={styles.memberMain}>
      <View>
        <Text style={[styles.verifyHeading, Typography.HeadingSmall]}>
          {LanguageTranslation('ACTIONS_NEEDING_VERIFICATION', language[0])}
        </Text>
        <Text style={[styles.verifySubHeading, Typography.Label]}>
          Respond to all submissions within 2 days
        </Text>
      </View>
      {userData?.length > 0 ? (
        <View>
          {userData?.map((item: any) => {
            return (
              <TouchableOpacity
                key={item?.id}
                style={[
                  styles.verifyContainerMain,
                  {
                    backgroundColor:
                      getItemVerified(item) === 0
                        ? Colors.accentYellow
                        : Colors.accentCoral,
                  },
                ]}
                onPress={() => handlePress(item)}
              >
                <View style={styles.verifyContainer}>
                  <ProgressImage
                    renderIndicator={() => (
                      <ActivityIndicator color={Colors.warmNaturalType} />
                    )}
                    style={styles.verifyImg}
                    borderTopLeftRadius={10}
                    borderTopRightRadius={10}
                    source={{
                      uri: item?.action?.photo?.url,
                    }}
                  />
                  <View style={styles.verifyRow}>
                    {item?.user?.profilePicture?.url ? (
                      <Image
                        style={styles.verifyProfileImg}
                        source={{ uri: item?.user?.profilePicture?.url }}
                      />
                    ) : (
                      <View style={[styles.verifyLeaderView]}>
                        <Text
                          style={[
                            styles.memberLeaderText,
                            Typography.HeadingSmall,
                          ]}
                        >
                          {`${DisplayNameProfile(item?.user)}`}
                        </Text>
                      </View>
                    )}
                    <View style={styles.verifyUserInfoContainer}>
                      <Text
                        style={[styles.verifyUserName, Typography.HeadingSmall]}
                        numberOfLines={1}
                      >
                        {item?.user?.displayName}
                      </Text>
                      <Text
                        style={[styles.verifyDescription, Typography.hyperLink]}
                        numberOfLines={2}
                      >
                        {item?.action?.localeStrings?.title}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[styles.verifyDueDateText, Typography.Label]}
                  >{` ${DaysDifference(item)} ${daysAgo.replace(
                    '(X)',
                    ''
                  )}  ${LanguageTranslation(
                    'RESPONSE_DUE',
                    language[0]
                  )} `}</Text>
                </View>
                {getItemVerified(item) === 0 ? (
                  <View style={styles.verifyTabRowView}>
                    <Text style={styles.reviewedText} numberOfLines={1}>
                      {'start review'}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handlePress(item)}
                      style={{ alignSelf: 'flex-end' }}
                    >
                      <Text style={styles.continueBtnText}>start now</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.verifyTabRowView}>
                    <Text style={styles.reviewedText} numberOfLines={1}>
                      {`${getItemVerified(item)}/${`${getTotalActionItemCount(item)}`
                        } items reviewed`}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handlePress(item)}
                      style={{ alignSelf: 'flex-end' }}
                    >
                      <Text style={styles.continueBtnText}>Continue</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ) : (
        <View style={styles.verifyContainerOne}>
          <Text
            style={[styles.verifyEmptyText, Typography.HeadingSmall]}
            numberOfLines={2}
          >
            {'No action available for verification'}
          </Text>
        </View>
      )}
    </View>
  );
};
export default VerifyTab;
