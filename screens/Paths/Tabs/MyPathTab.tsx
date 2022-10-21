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
import { useLazyQuery } from '@apollo/client';
import { GET_NEED_TO_VERIFY_ACTIONS } from 'modules/Program';

const MyPathTab = ({ navigation, PathData, loading }) => {
  const [data, setData] = useState();
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setTrackId = useSetRecoilState(TrackId);
  const hideTitle = LanguageTranslation('MY_PATHS_HIDE', language);
  const showTitle = LanguageTranslation('MY_PATHS_VIEW', language);
  const [verifyDataIs, setVerifyData] = React.useState([]);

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

  const handleLeaderNavigation = (item) => {
    let leaderData;
    item?.groupsByTrackGroupTrackIdAndGroupId?.nodes?.map((value) => {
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
              console.log('aaaaa');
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
    console.log(verfiy?.length);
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
            contentContainerStyle={{ marginBottom: 16 }}
            bounces={false}
            keyExtractor={(item: { id: string }) => item.id}
            showsVerticalScrollIndicator={false}
            // ListFooterComponent={<PathFooter onPress={handleFooter} />}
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
                    <Text style={styles.myPathTitle} numberOfLines={1}>
                      {item?.localeStrings?.name}
                    </Text>
                    <View style={{ marginHorizontal: 13 }}>
                      <ProgressBar
                        progress={getProgress(item)}
                        color={Colors.yellow}
                        style={styles.myPathProgress}
                      />
                      {getLocaleLeaderData(item) ? (
                        <View style={styles.myPathSubContainer}>
                          <View style={styles.myPathRowView}>
                            {getLocalLeaderActions(item) ? (
                              <Text
                                style={styles.myPathNextText}
                                numberOfLines={1}
                              >
                                {item?.next}
                              </Text>
                            ) : (
                              <Text
                                style={styles.myPathNextText}
                                numberOfLines={1}
                              >
                                {item?.next}
                              </Text>
                            )}

                            <AttentionBell />
                          </View>
                          <Button
                            onPress={() => handleLeaderNavigation(item)}
                            style={styles.myPathButton}
                            label={item?.CTA}
                          />
                        </View>
                      ) : null}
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
