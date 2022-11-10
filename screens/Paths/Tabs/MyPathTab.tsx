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
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { default as ProgressImage } from 'react-native-image-progress';
import { LanguageData, LoggedInUserId, ObjectArrayList, ObjectTypeData, OwnerID, TrackId } from 'services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import { MatureTreeRecuringCA } from 'screens/ProgramsDetailView/components/subComponents/RecurringCareAction';
import { getRecurringDay, myPathRecurringDay } from 'screens/ProgramsDetailView/components/subComponents/DateDisplay';

interface Props {
  navigation: any;
  PathData: any;
  loading: boolean
}

const MyPathTab: React.FC<Props> = ({ navigation, PathData, loading }) => {
  const [data, setData] = useState(PathData);
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setOwnerId = useSetRecoilState(OwnerID);
  const getObjectTypeData = useRecoilValue(ObjectTypeData);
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
  }, [PathData]);

  const handleShow = (index: any, item: any) => {
    let emptyArray = PathData;
    emptyArray[index] = { ...item, complete: !item?.complete };
    setData([...emptyArray]);
  };

  const getProgress = (item: any) => {
    if (item?.trackActions?.totalCount > 0) {
      let progress;
      const trackActions = item?.trackActions?.totalCount;
      let emptyArray: any = [];
      item?.userActions?.nodes?.map((value: any) => {
        if (item?.id === value?.trackId) {
          let exist = emptyArray?.find(
            (dataIs: any) => dataIs?.action?.id === value?.action?.id
          );
          if (!exist) {
            emptyArray.push(value);
          }
        }
      });
      const uniqueList = emptyArray?.filter((value: any) => value?.complete);
      progress = uniqueList?.length / trackActions;
      return Math.round(progress * 10) / 10;
    } else {
      return 1;
    }
  };

  const handleTakeAction = (item: any) => {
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
  const getLocaleLeaderData = (item: any) => {
    let isLeader;
    item?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.map((value: any) => {
      isLeader = value?.groupMembershipsByEntityId?.nodes?.find(
        (leader: any) => leader?.actor?.id === loggedInUserId
      );
    });
    return isLeader;
  };

  const handleLeaderNavigation = (item: any) => {
    let leaderData;
    item?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.map((value: any) => {
      leaderData = value?.groupMembershipsByEntityId?.nodes[0];
    });
    let trackName = item?.localeStrings?.name;
    let groupName = item?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]?.name;
    let params = item;
    navigation.navigate('ProgramsLeaderDashBoard', {
      params: params,
      item: leaderData,
      trackName,
      groupName,
    });
  };

  const getCareAction = (item: any) => {
    let careActionData = null;
    let dueDate = false;
    let careData = MatureTreeRecuringCA(
      getObjectTypeData,
      item
    );
    const { matureActionsArray } = careData;
    matureActionsArray?.map((data: any) => {
      if (
        !dueDate &&
        ['Now', 'Today'].includes(myPathRecurringDay(data, item))
      ) {
        dueDate = true;
        careActionData = data;
      }
    });
    return careActionData
  }

  const getResident = (item: any) => {
    let count = 0;
    let indexValue: any = null;
    let indexIs = 0;
    item?.trackActions?.nodes?.map((value: any, index: any) => {
      if (count === 0) {
        if (value?.action?.userActions?.nodes[0]?.complete !== true) {
          if (value?.action?.userActions?.nodes[0]?.actionStarted !== null || value?.action?.userActions?.nodes[0]?.actionStarted !== undefined) {
            indexValue = value;
            indexIs = index;
          } else {
            indexIs = index;
            indexValue = value;
          }
          count++;
        } else {
          indexValue = value;
        }
      }
    });
    return indexValue;
  };
  const NavigateToCareAction = (item: any) => {
    let careActionData;
    const trackId = item?.id
    const ownerId = item?.ownerId
    let dueDate = false;
    let careData = MatureTreeRecuringCA(
      getObjectTypeData,
      item
    );
    const { matureActionsArray } = careData;
    careActionData = matureActionsArray;
    matureActionsArray?.map((data: any) => {
      if (
        !dueDate &&
        ['Now', 'Today'].includes(myPathRecurringDay(data, item))
      ) {
        dueDate = true;
        careActionData = data;
      }
    });
    const distinctArray = [...new Set(getCareAction(item)?.uniqueIds?.map((value: any) => value?.id))];
    let data = {
      objectId: 'treeObjectId',
      objectArrayList: distinctArray,
      trackTitle: item?.localeStrings?.name,
      id: careActionData?.id,
      trackId,
      ownerId,
      dataTags: careActionData?.dataTags,
      actionTitle: careActionData?.localeStrings?.title,
    };
    setObjectList(data);
    navigation.navigate('ActionScreen', {
      objectId: 'treeObjectId',
      objectArrayList: distinctArray,
      trackTitle: item?.localeStrings?.name,
      id: careActionData?.id,
      ownerId,
      trackId,
      dataTags: careActionData?.dataTags,
      actionTitle: careActionData?.localeStrings?.title,
    });
  }
  const navigateToAction = (item: any) => {
    let count = 0;
    let indexValue: any = null;
    let indexIs = 0;
    const trackId = item?.id
    const ownerId = item?.ownerId
    const dataTags = indexValue?.action?.dataTags
    const actionTitle = indexValue?.action?.localeStrings?.title
    item?.trackActions?.nodes?.map((value: any, index: any) => {
      if (count === 0) {
        if (!value?.action?.userActions?.nodes[0]?.complete) {
          if (value?.action?.userActions?.nodes[0]?.actionStarted) {
            indexValue = index;
            indexIs = index;
          } else {
            indexIs = index;
            indexValue = value;
          }
          count++;
        }
      }
    });
    setObjectList(null)
    navigation.navigate('ActionScreen', {
      trackTitle: item?.localeStrings?.name,
      id: indexValue?.action?.id,
      trackId,
      ownerId,
      dataTags,
      actionTitle,
    });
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
            renderItem={({ item, index }: any) => (
              <>
                {item?.complete ? (
                  <TouchableOpacity style={styles.myPathContainerOne}>
                    <View
                      style={{
                        backgroundColor: Colors.warmNeutralGround,
                        borderRadius: 10,
                      }}
                    >
                      <Text style={styles.myPathHideTitle} numberOfLines={1}>
                        {item?.localeStrings?.name}
                      </Text>
                      <Text style={styles.myPathHideDes} numberOfLines={1}>
                        {item?.owner?.displayName}
                      </Text>
                    </View>
                    <View style={styles.myPathHideRowView}>
                      <Text style={styles.myPathCompletedText}>
                        {'Completed'}
                      </Text>
                      <TouchableOpacity
                        onPress={() => handleShow(index, item)}
                        style={styles.myPathHideButtonOne}
                      >
                        <Text style={styles.myPathHideBtnText}>
                          {showTitle ? showTitle : 'VIEW'}
                        </Text>
                        <HideIcon />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ) : (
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
                    <Text style={[styles.myPathTitle, { marginBottom: 24 }]} numberOfLines={1}>
                      {item?.localeStrings?.name}
                    </Text>
                    <View style={{ marginHorizontal: 13 }}>
                      {/* <ProgressBar
                        progress={getProgress(item)}
                        color={Colors.yellow}
                        style={styles.myPathProgress}
                      /> */}
                      {getLocaleLeaderData(item) ? (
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
                      ) : (
                        <>
                          {
                            getResident(item) ? (
                              <View
                                style={[
                                  styles.myPathSubContainer,
                                  {
                                    backgroundColor: Colors.boldBlue,
                                  },
                                ]}
                              >
                                <View style={styles.myPathRowView}>
                                  {getCareAction(item) ?
                                    <Text
                                      style={styles.myPathNextText}
                                      numberOfLines={1}
                                    >
                                      {`Next: ${getCareAction(item)?.localeStrings?.title}`}
                                    </Text> : <Text
                                      style={styles.myPathNextText}
                                      numberOfLines={1}
                                    >
                                      {`Next: ${getResident(item)?.action?.localeStrings?.title}`}
                                    </Text>}
                                  {getCareAction(item) ? <AttentionBell /> : null}
                                </View>
                                <Button
                                  onPress={() => getCareAction(item) ? NavigateToCareAction(item) : navigateToAction(item)}
                                  style={styles.myPathButton}
                                  label={getCareAction(item) ? getCareAction(item)?.callToAction : getResident(item)?.action?.localeStrings?.callToAction}
                                />
                              </View>
                            ) : null
                          }
                        </>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={() => handleShow(index, item)}
                      style={styles.myPathHideButton}
                    >
                      <Text style={styles.myPathHideBtnText}>
                        {hideTitle ? hideTitle : 'HIDE'}
                      </Text>
                      <HideIcon />
                    </TouchableOpacity>
                  </TouchableOpacity>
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


