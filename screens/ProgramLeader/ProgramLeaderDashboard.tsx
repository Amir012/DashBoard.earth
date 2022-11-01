import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import * as React from 'react';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { TABS } from './constants';
import ProgramTabBar from './components/ProgramTabBar';
import VerifyTab from './Tabs/VerifyTab';
import ProgramMemberTab from './Tabs/ProgramMemberTab';
import ProgressTab from './Tabs/ProgressTab';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageData, LoggedInUserId, UserSavedLocation } from 'services/state';
import { Ionicons } from '@expo/vector-icons';
import {
  GET_NEED_TO_VERIFY_ACTIONS,
  GET_PROGRAM_ACTION_IN_PROGRESS,
  GET_PROGRAM_MEMBERS,
  GET_PROGRAM_WHO_COMPLETED,
  GET_USER_LOCATION,
} from 'modules/Program';
import { useLazyQuery, useQuery } from '@apollo/client';
import { ActivityIndicator } from 'react-native-paper';
import WhoCompleted from 'screens/ActionScreen/components/WhoCompleted';
import { styles } from './styles';
interface Props {
  route: {
    params: {
      trackItem: null;
      deepLink: null;
    };
  };
  navigation: any;
}

const ProgramLeaderDashboard: React.FC<Props> = ({ navigation, route }) => {
  const groupName = route?.params?.groupName;
  const trackName = route?.params?.trackName;
  const trackId = route?.params?.params?.id;
  const groupId = route?.params?.item?.entityId;
  const displayName = `With ${route?.params?.params?.owner?.displayName}`;
  const trackDetails = route?.params?.params;
  const [verifyDataIs, setVerifyData] = React.useState([]);
  const getUserID = useRecoilValue(LoggedInUserId);
  const language = useRecoilState(LanguageData);
  const getLocation = useRecoilValue(UserSavedLocation);
  const setLocation = useSetRecoilState(UserSavedLocation);

  const [getUserLocation, { data: locationData }] = useLazyQuery(
    GET_USER_LOCATION,
    {
      fetchPolicy: 'no-cache',
    }
  );

  const [
    getWhoCompleted,
    { data: WhoCompletedData, loading: WhoCompletedLoading, error: WhoCompletedError },
  ] = useLazyQuery(GET_PROGRAM_WHO_COMPLETED, {
    fetchPolicy: 'no-cache',
  });

  const { data } = useQuery(GET_PROGRAM_MEMBERS, {
    variables: { groupId },
    fetchPolicy: 'no-cache',
  });
  const { data: actionData } = useQuery(
    GET_PROGRAM_ACTION_IN_PROGRESS,
    {
      variables: { groupId, trackId },
      fetchPolicy: 'no-cache',
    }
  );

  const { data: verifyData, loading: verifyLoading } =
    useQuery(GET_NEED_TO_VERIFY_ACTIONS, {
      variables: { groupId, trackId },
      fetchPolicy: 'no-cache',
    });

    React.useEffect(()=>{
      if(!getLocation){
          getUserLocation({
            variables: { userId: getUserID },
          });
      }
      else{
        getWhoCompleted({
          variables: {
            location: {
              type: 'Point',
              coordinates: getLocation?.coordinates
            },
            trackId,
          },
        });
      }
    },[getLocation, setLocation, getLocation])

    React.useEffect(()=>{
      if(locationData){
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
      }
    },[locationData])

  React.useEffect(() => {
    if (!verifyLoading && verifyData) {
      let verfiy:any = [];
      verifyData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes?.map(
        (item:any) => {
          item?.userActions?.nodes?.map((value:any) => {
            value?.userActionItems?.nodes?.map((actionValue:any) => {
              let isExist = verfiy?.find((existData:any)=> existData?.userActionId === value?.id)
              if (!isExist && actionValue?.actionItem?.selfVerifiable === false) {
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
      verfiy?.sort(function(a:any,b:any){
        return Number(new Date(a?.updatedAt)) - Number(new Date(b?.updatedAt));
      });
      setVerifyData(verfiy);
    }
  }, [verifyData, verifyLoading]);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.newGroundGreen }}>
      <View style={{marginTop:35}}/>
        <View style={styles.dashboardMain}>
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            <Image
              style={styles.dashboardImg}
              source={require('../../assets/images/leaderBackground.png')}
            />
            <TouchableOpacity
              style={styles.dashboardBackButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons
                name='chevron-back-outline'
                size={30}
                color={Colors.warmNaturalType}
              />
            </TouchableOpacity>
            <View style={styles.dashboardPositionView}>
              <Text
                style={[styles.dashboardTitleText, Typography.Headinglarge]}
                numberOfLines={2}
              >
                {trackDetails?.localeStrings?.name}
              </Text>
              <Text style={[styles.dashboardDescriptionText, Typography.Label]}>
                {displayName}
              </Text>
              <View style={{ marginTop: 13 }}>
                {verifyLoading && WhoCompletedLoading ? (
                  <ActivityIndicator
                    color={Colors.warmNaturalType}
                    size={'small'}
                    style={{ position: 'absolute' }}
                  />
                ) : (
                  <>
                    {WhoCompletedData?.tracks?.nodes.length > 0 ? (
                      <WhoCompleted
                        completors={WhoCompletedData?.tracks?.nodes[0]?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]?.groupMembersByEntityId?.nodes.map(
                          (a:any) => a.actor
                        )}
                        totalCount={
                          WhoCompletedData?.tracks?.nodes[0]
                            ?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]
                            ?.groupMembersByEntityId?.totalCount ?? 'undefined'
                        }
                        labelStyle={{ color: Colors.warmNaturalType }}
                      />
                    ) : null}
                  </>
                )}
              </View>
            </View>
            <View style={styles.dashboardTabView}>
              <Text
                style={[styles.dashboardActivityTitle, Typography.HeadingSmall]}
              >
                {LanguageTranslation('YOUR_PROGRAM_ACTIVITY', language[0])}
              </Text>
              {verifyLoading ? (
                <ActivityIndicator
                  color={Colors.boldGreenGround}
                  size={'small'}
                  style={{ flex: 1, alignSelf: 'center', marginVertical: 100 }}
                />
              ) : (
                <ProgramTabBar
                  userData={data}
                  actionData={actionData}
                  verifyData={verifyDataIs}
                  trackName={trackName}
                  groupName={groupName}
                >
                  {(selectedTab: string) => {
                    switch (selectedTab) {
                      case TABS.MEMBERS:
                        return <ProgramMemberTab userData={data} />;
                      case TABS.PROGRESS:
                        return <ProgressTab userData={actionData} />;
                      case TABS.VERIFY:
                        return (
                          <VerifyTab
                            userData={verifyDataIs}
                            trackId={trackId}
                            groupId={groupId}
                            trackName={trackName}
                            groupName={groupName}
                          />
                        );
                      default:
                    }
                  }}
                </ProgramTabBar>
              )}
            </View>
          </ScrollView>
        </View>
    </View>
  );
};
export default ProgramLeaderDashboard;
