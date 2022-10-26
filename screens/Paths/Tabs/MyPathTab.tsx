import Colors from 'constants/Colors';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { ActivityIndicator, ProgressBar } from 'react-native-paper';
import { styles } from './styles';
import AttentionBell from 'assets/svg/attentionBell.svg';
import HideIcon from 'assets/svg/hideIcon.svg';
import Button from 'components/Button';
import PathFooter from '../Components/PathFooter';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { default as ProgressImage } from 'react-native-image-progress';
import { LanguageData, LoggedInUserId, OwnerID, TrackId } from 'services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import ProgramActionCard from 'screens/Program/components/ProgramActionCard';

const MyPathTab = ({ navigation, PathData, loading }) => {
  const [data, setData] = useState();
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setTrackId = useSetRecoilState(TrackId);
  const hideTitle = LanguageTranslation('MY_PATHS_HIDE', language);
  const showTitle = LanguageTranslation('MY_PATHS_VIEW', language);
  const review = LanguageTranslation('PATH_CARD_ACTIONS_FOR_REVIEW', language);
  const noActionTitle = LanguageTranslation(
    'PATH_CARD_LOCAL_LEADER_HELP_RESIDENTS',
    language
  );
  const reviewButton = LanguageTranslation(
    'PATH_CARD_REVIEW_ACTIONS_BUTTON',
    language
  );
  const viewDashboard = LanguageTranslation(
    'PATH_CARD_LOCAL_LEADER_VIEW_DASHBOARD_BUTTON',
    language
  );

  useEffect(() => {
    if (PathData) {
      setData(PathData);
    }
  }, [PathData, loading]);

  const handleFooter = () => {
    console.log('handle Footer');
  };

  const handleShow = (index, item) => {
    let emptyArray = PathData;
    emptyArray[index] = { ...item, complete: !item?.complete };
    setData([...emptyArray]);
  };

  const getProgress = (item) => {
    if (item?.trackActions?.totalCount > 0) {
      let progress;
      const trackActions = item?.trackActions?.totalCount;
      let emptyArray: any = [];
      item?.userActions?.nodes?.map((value) => {
        if (item?.id === value?.trackId) {
          let exist = emptyArray?.find(
            (dataIs) => dataIs?.action?.id === value?.action?.id
          );
          if (!exist) {
            emptyArray.push(value);
          }
        }
      });
      const uniqueList = emptyArray?.filter((value) => value?.complete);
      progress = uniqueList?.length / trackActions;
      return Math.round(progress * 10) / 10;
    } else {
      return 1;
    }
  };

  const handleTakeAction = (item) => {
    if (!item) {
      navigation.replace('ProgramSelection');
    } else {
      analytics.track('program detail page - open', {
        $track_name: item?.localeStrings?.name,
      });
      Segment.trackWithProperties('program detail page - open', {
        $track_name: item?.localeStrings?.name,
      });
      Segment.identify(loggedInUserId);
      Segment.identifyWithTraits(loggedInUserId, {
        $track_name: item?.localeStrings?.name,
      });
      setOwnerId(item?.ownerId);
      setTrackId(item?.id);
      navigation.navigate('ProgramsDetail', {
        ownerId: item?.ownerId,
        trackId: item?.id,
        trackItem: item,
      });
    }
  };
  const getLocaleLeaderData = (item) => {
    let isLeader;
    item?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.map((value) => {
      isLeader = value?.groupMembershipsByEntityId?.nodes?.find(
        (leader) => leader?.actor?.id === loggedInUserId
      );
    });
    return isLeader;
  };

  const handleLeaderNavigation = (item:any) => {
    let leaderData:any = null;
    let groupName:any ='';
    item?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.map((value:any) => {
      if(!leaderData){
        groupName = value?.name;
        leaderData = value?.groupMembershipsByEntityId?.nodes?.find(
          (leader:any) => leader?.actor?.id === loggedInUserId
        );
      }
    });
    let trackName = item?.localeStrings?.name;
    let params = item;
    navigation.navigate('ProgramsLeaderDashBoard', {
      params: params,
      item: leaderData,
      trackName,
      groupName,
    });
  };

  const getLocalLeaderActions = (item) => {
    let verfiy = [];
    item?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]?.usersByGroupMemberEntityIdAndActorId?.nodes?.map(
      (val) => {
        val?.userActions?.nodes?.map((value) => {
          value?.userActionItems?.nodes?.map((actionValue) => {
            let isExist = verfiy?.find(
              (existData) => existData?.userActionId === value?.id
            );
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
    let diffData = verfiy?.filter((val) => val?.track?.id === item?.id);
    return diffData?.length;
  };

  return (
    <SafeAreaView style={styles.myPathMain}>
      {loading ? (
        <ActivityIndicator color={Colors.newGroundGreen} size={'small'} />
      ) : (
        <ScrollView
          style={styles.myPathScroll}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <FlatList
            data={data}
            contentContainerStyle={{ marginBottom: 24 }}
            bounces={false}
            keyExtractor={(item: { id: string }) => item.id}
            showsVerticalScrollIndicator={false}
            // ListFooterComponent={<PathFooter onPress={handleFooter} />}
            renderItem={({ item, index }: any) => (
              <>
                {getLocaleLeaderData(item) ? (
                  <TouchableOpacity
                    onPress={() => handleTakeAction(item)}
                    style={styles.myPathContainer}
                  >
                    <ProgressImage
                      renderIndicator={() => (
                        <ActivityIndicator color={Colors.boldGreenGround} />
                      )}
                      style={styles.myPathImg}
                      borderTopLeftRadius={10}
                      borderTopRightRadius={10}
                      source={{ uri: item?.photo?.url }}
                    />
                    <Text
                      style={[styles.myPathTitle, { marginBottom: 10 }]}
                      numberOfLines={1}
                    >
                      {item?.localeStrings?.name}
                    </Text>
                    <View style={{ marginHorizontal: 13 }}>
                      {getLocaleLeaderData(item) ? (
                        <>
                          {getLocalLeaderActions(item) > 0 ? (
                            <View
                              style={[
                                styles.myPathSubContainer,
                                {
                                  backgroundColor: Colors.accentCoral,
                                },
                              ]}
                            >
                              <View style={styles.myPathRowView}>
                                <Text
                                  style={styles.myPathNextText}
                                  numberOfLines={1}
                                >
                                  {`${getLocalLeaderActions(item)} ${review}`}
                                </Text>
                              </View>
                              <Button
                                onPress={() => handleLeaderNavigation(item)}
                                style={styles.myPathButton}
                                label={
                                  reviewButton ? reviewButton : 'REVIEW ACTIONS'
                                }
                              />
                            </View>
                          ) : (
                            <View
                              style={[
                                styles.myPathSubContainer,
                                {
                                  backgroundColor: Colors.boldBlue,
                                },
                              ]}
                            >
                              <View style={styles.myPathRowView}>
                                <Text
                                  style={styles.myPathNextText}
                                  numberOfLines={1}
                                >
                                  {noActionTitle}
                                </Text>
                              </View>
                              <Button
                                onPress={() => handleLeaderNavigation(item)}
                                style={styles.myPathButton}
                                label={
                                  viewDashboard
                                    ? viewDashboard
                                    : 'VIEW DASHBOARD'
                                }
                              />
                            </View>
                          )}
                        </>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                ) : (
                  <View style={{ marginHorizontal: 26, marginTop: 24 }}>
                    <ProgramActionCard item={item} navigation={navigation} />
                  </View>
                )}
              </>
            )}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
};
export default MyPathTab;

{
  /* <>
              //   {item?.complete ? ( */
}
//     <TouchableOpacity style={styles.myPathContainerOne}>
//       <View
//         style={{
//           backgroundColor: Colors.warmNeutralGround,
//           borderRadius: 10,
//         }}
//       >
//         <Text style={styles.myPathHideTitle} numberOfLines={1}>
//           {item?.localeStrings?.name}
//         </Text>
//         <Text style={styles.myPathHideDes} numberOfLines={1}>
//           {item?.owner?.displayName}
//         </Text>
//       </View>
//       <View style={styles.myPathHideRowView}>
//         <Text style={styles.myPathCompletedText}>
//           {'Completed'}
//         </Text>
//         <TouchableOpacity
//           onPress={() => handleShow(index, item)}
//           style={styles.myPathHideButtonOne}
//         >
//           <Text style={styles.myPathHideBtnText}>
//             {showTitle ? showTitle : 'VIEW'}
//           </Text>
//           <HideIcon />
//         </TouchableOpacity>
//       </View>
//     </TouchableOpacity>
//   ) : (
//     <TouchableOpacity
//       onPress={() => handleTakeAction(item)}
//       style={styles.myPathContainer}
//     >
//       <ProgressImage
//         renderIndicator={() => (
//           <ActivityIndicator color={Colors.boldGreenGround} />
//         )}
//         style={styles.myPathImg}
//         borderTopLeftRadius={10}
//         borderTopRightRadius={10}
//         source={{ uri: item?.photo?.url }}
//       />
//       <Text style={[styles.myPathTitle,{marginBottom:10}]} numberOfLines={1}>
//         {item?.localeStrings?.name}
//       </Text>
//       <View style={{ marginHorizontal: 13 }}>
//         {/* <ProgressBar
//           progress={getProgress(item)}
//           color={Colors.yellow}
//           style={styles.myPathProgress}
//         /> */}
//         {getLocaleLeaderData(item) ? (
//           <>
//             {getLocalLeaderActions(item) > 0 ? (
//               <View
//                 style={[
//                   styles.myPathSubContainer,
//                   {
//                     backgroundColor: Colors.accentCoral,
//                   },
//                 ]}
//               >
//                 <View style={styles.myPathRowView}>
//                   <Text
//                     style={styles.myPathNextText}
//                     numberOfLines={1}
//                   >
//                     {`${getLocalLeaderActions(item)} ${review}`}
//                   </Text>
//                 </View>
//                 <Button
//                   onPress={() => handleLeaderNavigation(item)}
//                   style={styles.myPathButton}
//                   label={
//                     reviewButton ? reviewButton : 'REVIEW ACTIONS'
//                   }
//                 />
//               </View>
//             ) : (
//               <View
//                 style={[
//                   styles.myPathSubContainer,
//                   {
//                     backgroundColor: Colors.boldBlue,
//                   },
//                 ]}
//               >
//                 <View style={styles.myPathRowView}>
//                   <Text
//                     style={styles.myPathNextText}
//                     numberOfLines={1}
//                   >
//                     {noActionTitle}
//                   </Text>
//                 </View>
//                 <Button
//                   onPress={() => handleLeaderNavigation(item)}
//                   style={styles.myPathButton}
//                   label={
//                     viewDashboard
//                       ? viewDashboard
//                       : 'VIEW DASHBOARD'
//                   }
//                 />
//               </View>
//             )}
//           </>
//         ) : null}
//       </View>
//       <TouchableOpacity
//         onPress={() => handleShow(index, item)}
//         style={styles.myPathHideButton}
//       >
//         <Text style={styles.myPathHideBtnText}>
//           {hideTitle ? hideTitle : 'HIDE'}
//         </Text>
//         <HideIcon />
//       </TouchableOpacity>
//     </TouchableOpacity>
//   )}
// </>
