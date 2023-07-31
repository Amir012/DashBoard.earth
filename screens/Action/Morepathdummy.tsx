import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  afterAuthDataState,
} from "services/state";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import WhoCompleted from "components/WhoCompleted";
import TrackPatners from "components/TrackPatners";
import Typography from "constants/Typography";
import { GET_USER_JOINED_TRACKS } from "modules/Program";
import { useQuery } from "@apollo/client";
import global from "services/global";

interface Props {
  navigation: any;
  allTracksLoading: any;
  actionList: any;
  screen: any;
  setTrackExist: any;
  afterAuth: any;
}
const Morepathdummy: React.FC<Props> = ({
  navigation,
  allTracksLoading,
  actionList,
  screen,
  setTrackExist,
  afterAuth,
}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setAuthData = useSetRecoilState(afterAuthDataState);
  const authData = useRecoilValue(afterAuthDataState);
  const { data: userJoinedData } = useQuery(GET_USER_JOINED_TRACKS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "no-cache",
  });

  useEffect(() => {
    if (afterAuth && actionList && authData) {
      let trackNotExist = false;
      actionList?.map((item: any) => {
        if (item?.id === authData?.trackId) {
          handleNavigation(item);
          trackNotExist = true;
          setAuthData(null);
        }
      });
      if (!trackNotExist) {
        setTrackExist(true);
        setAuthData(null);
      }
    }
  }, [actionList, afterAuth]);

  const handleNavigation = (item: any) => {
    const trackIds = [
      ...new Set(
        userJoinedData?.userTracks?.nodes?.map((item: any) => item?.trackId)
      ),
    ];
    if (authData?.trackId) {
      global.navigation_tap = authData?.screenName;
      global.afterAuth = true;
    } else {
      global.navigation_tap = screen;
    }
    global.previous_screen = "action_tab";
    let data = trackIds?.find((trackID) => trackID === item?.id);
    global.meTabClicked = true;
    if (data) {
      navigation.replace("Root", {
        screen: "Me",
        params: {
          screen: "ProgramsDetail",
          params: {
            trackId: item?.id,
            ownerId: item?.ownerId,
            trackItem: item,
          },
        },
      });
    } else {
      navigation.navigate("PathPreviewScreen", {previousScreen: true, trackId: item?.id, GroupsData: "" });
    }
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
        <Text style={styles.emptylisttext}>
          It looks like we don’t have any paths that fit your search! Change
          your filters to explore other options.
        </Text>
      </View>
    );
  };

  return (
    <View>
      {allTracksLoading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          style={{ paddingTop: 15 }}
        />
      ) : (
        <FlatList
          horizontal
          data={actionList || []}
          ListEmptyComponent={isempty}
          bounces={false}
          contentContainerStyle={{ paddingBottom: 20, paddingLeft: 14 }}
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
                <View style={{ flexDirection: "row", marginRight: 5 }}>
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
                        totalCount={item?.userTracks?.totalCount ?? "undefined"}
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
                      {
                        color: Colors.mainlyBlue,
                        textTransform: "capitalize",
                      },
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
      )}
    </View>
  );
};
export default Morepathdummy;
