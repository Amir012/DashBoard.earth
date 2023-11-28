import Colors from "constants/Colors";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { styles } from "./styles";
import AttentionBell from "assets/svg/attentionBell.svg";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import {
  LanguageData,
  ObjectArrayList,
  ObjectTypeData,
  OwnerID,
  TrackId,
} from "services/state";
import global from "services/global";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { myPathRecurringDay } from "screens/ProgramsDetailView/components/subComponents/DateDisplay";
import { myPathMatureTreeRecuringCA } from "../Components/MyPathRecurringCareAction";

interface Props {
  navigation: any;
  PathData: any;
  loading: boolean;
}

const MyPathTab: React.FC<Props> = ({ navigation, PathData, loading }) => {
  const [data, setData] = useState(PathData);
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const language = useRecoilValue(LanguageData);
  const setOwnerId = useSetRecoilState(OwnerID);
  const getObjectTypeData = useRecoilValue(ObjectTypeData);
  const setTrackId = useSetRecoilState(TrackId);
  useEffect(() => {
    if (PathData) {
      setData(PathData);
    }
  }, [PathData]);

  const handleTakeAction = (item: any) => {
    if (!item) {
      navigation.replace("ProgramSelection");
    } else {
      setOwnerId(item?.ownerId);
      setTrackId(item?.id);
      navigation.navigate("ProgramsDetail", {
        ownerId: item?.ownerId,
        trackId: item?.id,
        trackItem: item,
      });
    }
  };

  const getCareAction = (item: any) => {
    let careActionData = null;
    let dueDate = false;
    let careData = myPathMatureTreeRecuringCA(getObjectTypeData, item);
    const { matureActionsArray }: any = careData;
    matureActionsArray?.map((data: any, index: any) => {
      if (
        !dueDate &&
        ["Now", "Today"].includes(myPathRecurringDay(data, item))
      ) {
        dueDate = true;
        careActionData = data;
      }
    });
    return careActionData;
  };

  const getResident = (item: any) => {
    const indexValue = getIndexValue(item);
    return indexValue;
  };

  const NavigateToCareAction = (item: any) => {
    let careActionData;
    const trackId = item?.id;
    const ownerId = item?.ownerId;
    let dueDate = false;
    let careData = myPathMatureTreeRecuringCA(getObjectTypeData, item);
    const { matureActionsArray }: any = careData;
    careActionData = matureActionsArray;
    matureActionsArray?.map((data: any) => {
      if (
        !dueDate &&
        ["Now", "Today"].includes(myPathRecurringDay(data, item))
      ) {
        dueDate = true;
        careActionData = data;
      }
    });
    const distinctArray = [
      ...new Set(
        getCareAction(item)?.uniqueIds?.map((value: any) => value?.id)
      ),
    ];
    let data: any = {
      objectId: "treeObjectId",
      objectArrayList: distinctArray,
      trackTitle: item?.localeStrings?.name,
      id: careActionData?.id,
      trackId,
      ownerId,
      dataTags: careActionData?.dataTags,
      actionTitle: careActionData?.localeStrings?.title,
    };
    setObjectList(data);
    global.navigation_tap = "PathDiscoverScreen";
    navigation.navigate("ActionScreenNew", {
      objectId: "treeObjectId",
      objectArrayList: distinctArray,
      trackTitle: item?.localeStrings?.name,
      id: careActionData?.id,
      ownerId,
      trackId,
      dataTags: careActionData?.dataTags,
      actionTitle: careActionData?.localeStrings?.title,
    });
  };

  const navigateToAction = (item: any) => {
    setObjectList(null);
    let indexValue = getIndexValue(item);
    global.navigation_tap = "PathDiscoverScreen";
    navigation.navigate("ActionScreenNew", {
      trackTitle: item?.localeStrings?.name,
      id: indexValue?.action?.id,
      trackId: item?.id,
      ownerId: item?.ownerId,
      dataTags: indexValue?.action?.dataTags,
      actionTitle: indexValue?.action?.localeStrings?.title,
    });
  };

  const getIndexValue = (item: any) => {
    let count = 0;
    let indexValue: any = null;
    item?.trackActions?.nodes?.map((value: any, index: any) => {
      if (count === 0) {
        let indexNo = 0;
        if (
          value?.action?.userActions?.nodes?.length > 1 &&
          value?.action?.userActions?.nodes[0]?.complete === false &&
          value?.action?.userActions?.nodes[0]?.actionStarted === null
        ) {
          indexNo = 1;
        }
        if (value?.action?.userActions?.nodes[indexNo]?.complete !== true) {
          if (
            value?.action?.userActions?.nodes[indexNo]?.actionStarted !==
              null ||
            value?.action?.userActions?.nodes[indexNo]?.actionStarted !==
              undefined
          ) {
            indexValue = value;
          } else {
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

  return (
    <SafeAreaView style={styles.myPathMain}>
      {loading ? (
        <ActivityIndicator color={Colors.newGroundGreen} size={"small"} />
      ) : (
        <View style={styles.myPathScroll}>
          {data?.length <= 0 && (
            <Text style={styles.emptyMyPathState}>
              {LanguageTranslation("MY_PATHS_EMPTY_STATE", language)}
            </Text>
          )}
          <FlatList
            data={data}
            contentContainerStyle={{ paddingTop: 24 }}
            bounces={false}
            keyExtractor={(item: { id: string }) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }: any) => (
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
                  style={[styles.myPathTitle, { marginBottom: 24 }]}
                  numberOfLines={1}
                >
                  {item?.localeStrings?.name}
                </Text>
                <View style={{ marginHorizontal: 13 }}>
                  {getResident(item) ? (
                    <TouchableOpacity
                      style={[
                        styles.myPathSubContainer,
                        {
                          backgroundColor: Colors.boldBlue,
                        },
                      ]}
                      onPress={() =>
                        getCareAction(item)
                          ? NavigateToCareAction(item)
                          : navigateToAction(item)
                      }
                    >
                      <View style={styles.myPathRowView}>
                        {getCareAction(item) ? (
                          <Text style={styles.myPathNextText} numberOfLines={1}>
                            {`${LanguageTranslation(
                              "MY_PATH_CARD_NEXT",
                              language
                            )}: ${getCareAction(item)?.localeStrings?.title}`}
                          </Text>
                        ) : (
                          <Text style={styles.myPathNextText} numberOfLines={1}>
                            {`${LanguageTranslation(
                              "MY_PATH_CARD_NEXT",
                              language
                            )}: ${
                              getResident(item)?.action?.localeStrings?.title
                            }`}
                          </Text>
                        )}
                        {getCareAction(item) ? <AttentionBell /> : null}
                      </View>
                      <Button
                        onPress={() =>
                          getCareAction(item)
                            ? NavigateToCareAction(item)
                            : navigateToAction(item)
                        }
                        style={styles.myPathButton}
                        label={
                          getCareAction(item)
                            ? getCareAction(item)?.localeStrings?.callToAction
                            : getResident(item)?.action?.localeStrings
                                ?.callToAction
                        }
                      />
                    </TouchableOpacity>
                  ) : null}
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </SafeAreaView>
  );
};
export default MyPathTab;
