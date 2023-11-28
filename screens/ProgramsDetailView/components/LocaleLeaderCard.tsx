import * as React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles';
import Typography from 'constants/Typography';
import ProgramLeader from './ProgramLeader';
import { analytics } from 'services/analytics';
import { useSegment } from '../../../hooks/useSegment';
import { LanguageData, LocaleLeaderGroupName, LoggedInUserId } from '../../../services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';

interface Props {
  navigation: any;
  localeLeaderArray: any;
  trackDetail: any;
  isLeader: any;
  data: any;
  trackName: String;
  groupName: String;
}

const LocaleLeaderCard: React.FC<Props> = ({
  navigation,
  localeLeaderArray,
  trackDetail,
  isLeader,
  data,
  trackName,
  groupName,
}) => {
  // const { Segment } = useSegment();
  // const loggedInUserId = useRecoilValue(LoggedInUserId);
  // const language = useRecoilValue(LanguageData);
  // const [leaderData, setLeaderData] = React.useState(null);
  // const setLocaleLeaderGroupName = useSetRecoilState(LocaleLeaderGroupName);

  // const navigateToProgramLeader = (item: any) => {
  //   analytics.track("local_leader_dashboard_opened", {
  //     track_name: trackName,
  //     group_name: groupName,
  //   });
  //   Segment?.cio?.track(loggedInUserId, {
  //     name: "local_leader_dashboard_opened",
  //     data: {
  //       track_name: trackName,
  //       group_name: groupName,
  //     },
  //   });
  //   setLocaleLeaderGroupName(item?.groupName);
  //   navigation.navigate("ProgramsLeaderDashBoard", {
  //     params: trackDetail,
  //     item,
  //     trackName,
  //     groupName: item?.groupName,
  //   });
  // };
  // React.useEffect(() => {
  //   if (localeLeaderArray) {
  //     localeLeaderArray?.filter((item: any) => {
  //       if (item?.actor?.id === loggedInUserId) {
  //         setLeaderData(item);
  //       }
  //     });
  //   }
  // }, [localeLeaderArray]);
return null;
  // return (
  //   <View>
  //     {localeLeaderArray?.length > 0 || localeLeaderArray?.nodes?.length > 0 ? (
  //       <>
  //         <Text style={[styles.leaderText, { marginTop: 15 }, Typography.HeadingSmall]}>
  //           {isLeader ? 'Connect with your members' : LanguageTranslation("CONTACT_YOUR_LOCAL_LEADER", language)}
  //         </Text>
  //         <Text style={[styles.leaderDes, Typography.Bodyregular]}>
  //           {LanguageTranslation("CONTACT_YOUR_LOCAL_LEADER_SUBHEADING", language) || data?.track?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0].description}
  //         </Text>
  //         {leaderData ? (
  //           <ProgramLeader
  //             isOwner={isLeader}
  //             action={leaderData}
  //             onPress={() => navigateToProgramLeader(leaderData)}
  //           />
  //         ) : (
  //           <>
  //             {localeLeaderArray[0]?.nodes?.map((itemData: any) => (
  //               <ProgramLeader
  //                 key={itemData?.id}
  //                 isOwner={isLeader}
  //                 action={itemData}
  //                 trackName={trackName}
  //                 groupName={groupName}
  //                 onPress={() => navigateToProgramLeader(itemData)}
  //               />
  //             ))}
  //           </>
  //         )}
  //       </>
  //     ) : null}
  //   </View>
  // );
};
export default LocaleLeaderCard;
