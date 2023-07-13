import * as React from "react";
import { View, FlatList } from "react-native";
import ImpactActionCard from "./ImpactActionCard";
import ProgramRecurringCard from "./ProgramRecurringCard";
import ProgramActionCard from "./ProgramActionCard";
import global from "services/global";
interface Props {
  setInRecoil?: any;
  trackName?: string;
  reference?: any;
  navigation?: any;
  setOwnerId?: any;
  setTrackId?: any;
  completeActionsData?: any;
  trackId?: string;
  ownerId?: string;
  trackDetail?: any;
  data?: any;
  TreesData?: any;
  colorProps?: any;
}

const ProgramDetailActionCard: React.FC<Props> = ({
  setInRecoil,
  trackName,
  reference,
  navigation,
  setOwnerId,
  setTrackId,
  completeActionsData,
  trackId,
  ownerId,
  trackDetail,
  data,
  TreesData,
  colorProps,
}) => {
  const navigateToAction = (item: any) => {
    global.Programsdetail_navigation = "ProgramsDetail";
    const dataTags = item?.action?.dataTags;
    const actionTitle = item?.action?.title;
    setOwnerId(ownerId);
    setTrackId(trackId);
    if (item?.isRecurring != null) {
      const distinctArray = [
        ...new Set(item?.uniqueIds?.map((value: any) => value?.id)),
      ];
      let data = {
        objectId: "treeObjectId",
        objectArrayList: distinctArray,
        trackTitle: item?.name,
        id: item?.id,
        trackId,
        ownerId,
        dataTags,
        actionTitle,
      };
      setInRecoil(data);
      navigation.navigate("ActionScreenNew", {
        objectId: "treeObjectId",
        objectArrayList: distinctArray,
        trackTitle: item?.name,
        id: item?.id,
        ownerId,
        trackId,
        dataTags,
        actionTitle,
      });
    } else {
      navigation.navigate("ActionScreenNew", {
        trackTitle: trackDetail?.name,
        id: item?.action ? item?.action?.id : item?.id,
        trackId,
        ownerId,
        dataTags,
        actionTitle,
      });
    }
  };

  const getCompletorUser = (item: any) => {
    let array: any = [];
    item?.action?.allUserActions?.nodes?.map((a: any) =>
      array.push({ ...a.user, id: a.id })
    );
    return array;
  };

  return (
    <FlatList
      ref={reference}
      initialScrollIndex={0}
      initialNumToRender={completeActionsData?.length}
      onScrollToIndexFailed={(info) => {
        const wait = new Promise((resolve) => setTimeout(resolve, 500));
        wait.then(() => {
          reference.current?.scrollToIndex({
            index: info.index,
            animated: true,
          });
        });
      }}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ marginLeft: 10, paddingRight: 16 }}
      data={completeActionsData || []}
      keyExtractor={(item) => item?.action?.id || item?.id}
      renderItem={({ item }: any) => (
        <View style={{ flexDirection: "row" }}>
          {item?.tag === "Event" ? (
            <ImpactActionCard
              BackgroundColor={colorProps}
              EventData={item?.action}
              onPressEvent={() => navigateToAction(item)}
            />
          ) : (
            <>
              {item?.tag === "care-action" ? (
                <ProgramRecurringCard
                  BackgroundColor={colorProps}
                  TreesData={TreesData}
                  trackTitle={data?.track?.owner?.displayName}
                  action={item}
                  trackName={trackDetail?.name}
                  onPress={() => navigateToAction(item)}
                  screenName={"ProgramDetail"}
                />
              ) : (
                <ProgramActionCard
                  BackgroundColor={colorProps}
                  trackName={trackName}
                  data={data}
                  containerStyle={{ width: 277, marginHorizontal: 13 }}
                  trackTitle={data?.track?.owner?.displayName}
                  completors={getCompletorUser(item)}
                  action={item?.action}
                  onPress={() => navigateToAction(item)}
                  screenName={"ProgramDetail"}
                />
              )}
            </>
          )}
        </View>
      )}
    />
  );
};
export default ProgramDetailActionCard;
