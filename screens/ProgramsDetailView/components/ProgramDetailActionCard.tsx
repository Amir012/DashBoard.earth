import * as React from 'react';
import { View, FlatList } from 'react-native';
import ImpactActionCard from './ImpactActionCard';
import ProgramRecurringCard from './ProgramRecurringCard';
import ProgramActionCard from './ProgramActionCard';

const ProgramDetailActionCard = ({
  setInRecoil,
  trackName,
  reference,
  navigation,
  setOwnerId,
  setTrackId,
  completeActionsData,
  objectListIDs,
  trackId,
  ownerId,
  trackDetail,
  data,
  TreesData,
  colorProps,
}) => {
  const navigateToAction = (item: any) => {
    const dataTags = item?.action?.dataTags;
    const actionTitle = item?.action?.title;
    setOwnerId(ownerId);
    setTrackId(trackId);
    if (item?.isRecurring != null) {
      const filteredList = objectListIDs?.filter((value) => value?.objectType === item?.objectType);
      const distinctArray = [...new Set(filteredList?.map((value) => value?.id))];
      let data = {
        objectId: 'treeObjectId',
        objectArrayList: distinctArray,
        trackTitle: item?.name,
        id: item?.id,
        trackId,
        dataTags,
        actionTitle,
      };
      setInRecoil(data);
      navigation.navigate('ActionScreen', {
        objectId: 'treeObjectId',
        objectArrayList: distinctArray,
        trackTitle: item?.name,
        id: item?.id,
        trackId,
        dataTags,
        actionTitle,
      });
    } else {
      navigation.navigate('ActionScreen', {
        trackTitle: trackDetail?.name,
        id: item?.action ? item?.action?.id : item?.id,
        trackId,
        dataTags,
        actionTitle,
      });
    }
  };

  return (
    <FlatList
      ref={reference}
      initialScrollIndex={0}
      initialNumToRender={completeActionsData?.length}
      onScrollToIndexFailed={(info) => {
        const wait = new Promise((resolve) => setTimeout(resolve, 500));
        wait.then(() => {
          reference.current?.scrollToIndex({ index: info.index, animated: true });
        });
      }}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ marginLeft: 10, paddingRight: 16 }}
      data={completeActionsData}
      renderItem={({ item }: any) => (
        <View style={{ flexDirection: 'row' }}>
          {item?.tag === 'Event' ? (
            <ImpactActionCard
              BackgroundColor={colorProps}
              EventData={item?.action}
              onPressEvent={() => navigateToAction(item)}
            />
          ) : (
            <>
              {item?.tag === 'care-action' ? (
                <ProgramRecurringCard
                  BackgroundColor={colorProps}
                  TreesData={TreesData}
                  trackTitle={data?.track?.owner?.displayName}
                  action={item}
                  onPress={() => navigateToAction(item)}
                  screenName={'ProgramDetail'}
                />
              ) : (
                <ProgramActionCard
                  BackgroundColor={colorProps}
                  trackName={trackName}
                  containerStyle={{ width: 273, marginHorizontal: 13 }}
                  trackTitle={data?.track?.owner?.displayName}
                  completors={item?.action?.allUserActions?.nodes.map((a) => a.user)}
                  action={item?.action}
                  onPress={() => navigateToAction(item)}
                  screenName={'ProgramDetail'}
                />
              )}
            </>
          )}
        </View>
      )}
      keyExtractor={(item: { id: string }) => item.id}
    />
  );
};
export default ProgramDetailActionCard;
