import * as React from 'react';
import Typography from 'constants/Typography';
import { Text, View } from 'react-native';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { DisplayNameProfile } from 'utils/DisplayNameProfile';
import { DaysDifference } from 'utils/DaysDifference';
import { styles } from './styles';
import Colors from 'constants/Colors';
import { ActivityIndicator } from 'react-native-paper';
import { default as ProgressImage } from 'react-native-image-progress';

const ProgressTab = (userData: any) => {
  const [ProgressData, setProgressData] = React.useState([]);
  const language = useRecoilState(LanguageData);
  const daysAgo = LanguageTranslation('DAYS_AGO', language[0]);
  const [sortedProgressData, setSortedProgressData] = React.useState([]);

  React.useEffect(() => {
    let dataArr: any = [];
    if (userData?.userData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes.length > 0) {
      userData?.userData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes.map((item: any) => {
        if (item?.userActions?.nodes.length > 0) {
          item?.userActions?.nodes.map((val: any) => {
            if (val?.userActionItems.nodes.length > 0) {
              val?.userActionItems.nodes.map((data: any) => {
                dataArr.push(data);
              });
            }
          });
        }
      });
    }
    setProgressData(dataArr);
  }, [userData]);

  React.useEffect(() => {
    setSortedProgressData(
      ProgressData?.sort(function (a, b) {
        return Number(new Date(b.createdAt) - Number(new Date(a.createdAt)));
      })
    );
  }, [ProgressData]);

  return (
    <View style={styles.memberMain}>
      <Text style={[styles.progressHeading, Typography.HeadingSmall]}>
        {LanguageTranslation('MEMBER_ACTIONS_PROGRESS', language[0])}
      </Text>
      {sortedProgressData ? (
        <View>
          {sortedProgressData?.map((item: any) => {
            return (
              <View style={styles.progressContainer} key={item?.id}>
                {item?.user?.profilePicture?.url ? (
                  <ProgressImage
                    renderIndicator={() => <ActivityIndicator color={Colors.warmNeutralGround} />}
                    style={styles.verifyProfileImg}
                    source={{ uri: item?.user?.profilePicture?.url }}
                    borderRadius={100}
                  />
                ) : (
                  <View style={[styles.verifyLeaderView]}>
                    <Text style={[styles.memberLeaderText, Typography.HeadingSmall]}>
                      {`${DisplayNameProfile(item?.user)}`}
                    </Text>
                  </View>
                )}
                <View style={styles.progressUserInfoContainer}>
                  <Text
                    style={[styles.progressUserName, Typography.HeadingSmall]}
                    numberOfLines={1}
                  >
                    {item?.user?.displayName}
                  </Text>
                  <Text style={[styles.progressDes, Typography.Bodyregular]} numberOfLines={3}>
                    {item?.action?.localeStrings?.title}
                  </Text>
                  <Text style={[styles.progressJoinText, Typography.Timestamp]}>
                    {`${LanguageTranslation('STARTED', language[0])} ${DaysDifference(
                      item
                    )} ${daysAgo.replace('(X)', '')}`}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        <View style={styles.progressContainer}>
          <Text style={[styles.progressUserName, Typography.HeadingSmall]} numberOfLines={2}>
            {'No action exists in progress'}
          </Text>
        </View>
      )}
    </View>
  );
};
export default ProgressTab;
