import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Union from "assets/svg/Union.svg";
import Modal from "react-native-modal";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  GET_GROUPS,
  GET_PROGRAM_TRACKS,
  GET_SINGLE_ACTION_NAME,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
  ProgramJoin,
  MemberShipSource,
} from "services/state";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import WhoCompleted from "components/WhoCompleted";
import TrackPatners from "components/TrackPatners";
import Typography from "constants/Typography";

interface Props {
  navigation: any;
  allTracksLoading: any;
  actionList: any;
}
const Morepathdummy: React.FC<Props> = ({
  navigation,
  allTracksLoading,
  actionList,
}) => {
  const language = useRecoilValue(LanguageData);

  const handleNavigation = (item: any) => {
    navigation.navigate("PathPreviewScreen", { param: item, GroupsData: "" });
  };

  const getPartnerUser = (item: any, String: string) => {
    let array: any = [];
    if (String === "TrackPatners") {
      if (item?.owner?.profilePicture) {
        array.push({ ...item?.owner, id: item?.ownerId });
        item?.partnerTrue?.nodes?.map((a: any, index: any) => {
          if (index < 3) array.push({ ...a.user, id: a.id });
        });
      } else {
        item?.partnerTrue?.nodes?.map((a: any) =>
          array.push({ ...a.user, id: a.id })
        );
      }
    } else {
      item?.userTracks?.nodes?.map((a: any) =>
        array.push({ ...a.user, id: a.id })
      );
    }
    return array;
  };

  const isempty = () => {
    return (
      <View style={styles.emptyListView}>
        <Text
          style={{
            width: 311,
            height: 125,
            borderRadius: 9,
            padding: 11,
            color: Colors.text,
            backgroundColor: "#EB7F65",
            paddingTop: 20,
          }}
        >
          It looks like we don’t have any paths that fit your search! Change
          your filters to explore other options.
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.morePathMain}>
      <View />
      {allTracksLoading ? (
        <ActivityIndicator color={Colors.boldGreenGround} />
      ) : (
        <View style={styles.morePathScroll}>
          <FlatList
            horizontal
            data={actionList || []}
            ListEmptyComponent={isempty}
            bounces={false}
            contentContainerStyle={{ paddingBottom: 20, paddingLeft: 24,}}
            keyExtractor={(item: { id: string }) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                onPress={() => handleNavigation(item)}
                style={styles.morePathMainContainer}
              >
                <View style={styles.morePathSubContainer}>
                  <ProgressImage
                    renderIndicator={() => (
                      <ActivityIndicator color={Colors.boldGreenGround} />
                    )}
                    style={styles.morePathImage}
                    source={{ uri: item?.photo?.url }}
                    borderTopLeftRadius={9}
                    borderTopRightRadius={9}
                  />
                  <View style={{ flexDirection: "row" }}>
                    <View style={{ width: "70%" }}>
                      {item?.partnerTrue?.nodes ? (
                        <TrackPatners
                          labelStyle={[
                            {
                              color: Colors.boldBlue,
                              textTransform: "capitalize",
                            },
                            Typography.memberText,
                          ]}
                          completors={getPartnerUser(item, "TrackPatners")}
                          members
                          totalCount={
                            item?.userTracks?.totalCount ?? "undefined"
                          }
                        />
                      ) : (
                        <>
                          {item?.owner?.profilePicture?.url ? (
                            <View style={styles.indicatorView}>
                              <ProgressImage
                                renderIndicator={() => (
                                  <ActivityIndicator
                                    color={Colors.warmNaturalType}
                                  />
                                )}
                                borderRadius={100}
                                style={styles.animatedImage}
                                source={{
                                  uri: item?.owner?.profilePicture?.url,
                                }}
                              />
                            </View>
                          ) : null}
                        </>
                      )}
                    </View>
                    <WhoCompleted
                      labelStyle={[
                        { color: Colors.boldBlue, textTransform: "capitalize" },
                        Typography.memberText,
                      ]}
                      completors={getPartnerUser(item, "WhoCompleted")}
                      members
                      totalCount={item?.userTracks?.totalCount ?? "undefined"}
                    />
                  </View>
                  <Text style={styles.morePathTitle}>
                    {item?.localeStrings?.name}{" "}
                  </Text>
                  <Text style={styles.morePathDescription} numberOfLines={4}>
                    {item?.localeStrings?.description}{" "}
                  </Text>
                </View>
                <Button
                  onPress={() => handleNavigation(item)}
                  style={styles.morePathBtn}
                  label={LanguageTranslation("Learn_more", language)}
                />
                {item?.new ? (
                  <View style={styles.morePathNewView}>
                    <Text style={styles.morePathNewtext}>new</Text>
                  </View>
                ) : null}
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};
export default Morepathdummy;
