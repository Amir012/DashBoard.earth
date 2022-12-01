import * as React from 'react';
import Typography from 'constants/Typography';
import { Text, View, Image } from 'react-native';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { DaysDifference } from 'utils/DaysDifference';
import { DisplayNameProfile } from 'utils/DisplayNameProfile';
import { styles } from './styles';
const ProgramMemberTab = ({ userData }) => {
  const language = useRecoilState(LanguageData);
  const daysAgo = LanguageTranslation('DAYS_AGO', language[0]);

  return (
    <View style={styles.memberMain}>
      <Text style={[styles.memberHeading, Typography.HeadingSmall]}>
        {LanguageTranslation('MEMBERS_CA', language[0])}
      </Text>
      {userData?.group?.usersByGroupMemberEntityIdAndActorId.totalCount > 0 ? (
        <View>
          {userData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes?.map((item: any) => {
            return (
              <View style={styles.memberContainer} key={item?.id}>
                {item?.profilePicture?.url ? (
                  <Image style={styles.memberImg} source={{ uri: item?.profilePicture?.url }} />
                ) : (
                  <View style={[styles.memberLeaderView]}>
                    <Text style={[styles.memberLeaderText, Typography.HeadingSmall]}>
                      {`${DisplayNameProfile(item)}`}
                    </Text>
                  </View>
                )}
                <View style={styles.memberUserInfoContainer}>
                  <Text style={[styles.memberUsername, Typography.HeadingSmall]} numberOfLines={1}>
                    {item?.displayName}
                  </Text>
                  <Text style={[styles.memberJoinText, Typography.Timestamp]}>
                    {`${LanguageTranslation('JOINED', language[0])} ${DaysDifference(
                      item
                    )} ${daysAgo.replace('(X)', '')}`}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        <View style={styles.memberContainer}>
          <Text style={[styles.memberEmptyText, Typography.HeadingSmall]} numberOfLines={2}>
            {'Program members are not exists'}
          </Text>
        </View>
      )}
    </View>
  );
};
export default ProgramMemberTab;
