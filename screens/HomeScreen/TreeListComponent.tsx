import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { mdStyles, styles } from "./styles";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import HalfSun from "assets/svg/halfSun.svg";
import { useRecoilValue, useSetRecoilState } from "recoil";
import Button from "components/Button";
import {
  actionDetailOpen,
  LanguageData,
  TrackId,
  userActionState,
} from "services/state";
import RegularText from "components/RegularText";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import global from "services/global";
import Duration from "components/Duration";
import Time from "assets/svg/clockTransparent.svg";
import WhoCompletedProgram from "screens/ProgramsDetailView/components/WhoCompletedProgram";
import { getTrackList } from "screens/ProgramsDetailView/components/subComponents/DetailRefactoring";
import moment from "moment";
import Good from "../../assets/svg/Good.svg";
import Returnfinish from "../../assets/svg/Returnfinish.svg";
import Needfollow from "../../assets/svg/NeedFollowup.svg";
import Pending from "../../assets/svg/PendingIcon.svg";

interface Props {
  navigation: any;
  tracksList: any;
  allActionLoading: any;
  screen: any;
}
const TreeListComponent: React.FC<Props> = ({
  navigation,
  tracksList,
  allActionLoading,
  screen,
}) => {
  const setTrackId = useSetRecoilState(TrackId);
  const language = useRecoilValue(LanguageData);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const setUserAction = useSetRecoilState(userActionState);
  const [completeActionsData, setCompleteActionsData] = React.useState<any>([]);
  React.useEffect(() => {
    if (tracksList) {
      setTrackList(tracksList);
    }
  }, [tracksList]);
  const setTrackList = (OrgListValue: any) => {
    let data: any = getTrackList(OrgListValue);
    setCompleteActionsData(data?.arrayValue);
  };
  const getCompletorUser = (item: any) => {
    if (item?.action?.allUserActions?.nodes?.length > 0) {
      let array: any = [];
      item?.action?.allUserActions?.nodes?.map((a: any) => {
        array.push({ ...a.user, id: a.id });
      });
      return array;
    }
    return null;
  };

  const handleNavigation = (item: any) => {
    setTrackId(item?.trackId);
    setUserAction(true);
    global.navigation_tap = screen;
    if (global.navigation_tap === "HomeScreen") {
      global.previous_screen = "home_tab";
    } else {
      global.previous_screen = "action_tab";
    }
    setActionDetailOpen(false);
    navigation.navigate("ActionScreen", {
      trackId: item?.trackId,
      id: item?.action?.id,
    });
  };

  const getStatusForAction = (useractionsData: any) => {
    let index = 0;
    if (
      useractionsData?.length > 1 &&
      useractionsData[0]?.complete === false &&
      useractionsData[0]?.actionStarted === null
    ) {
      index = 1;
    }

    if (useractionsData?.length > 0) {
      let actionData = useractionsData[index];
      if (actionData) {
        if (actionData?.action?.selfVerifiable === false) {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted == null) {
              return (
                <View style={{ height: 47, justifyContent: "center" }}>
                  <View>
                    <RegularText
                      style={[
                        styles.programActionButtonText,
                        Typography.Label,
                        { color: Colors.black },
                      ]}
                    >
                      {LanguageTranslation("RETURN_AND_FINISH", language)}
                    </RegularText>
                  </View>
                </View>
              );
            }
          } else {
            if (actionData?.verified === false) {
              if (actionData?.rejected === false) {
                return (
                  <View
                    style={{
                      justifyContent: "center",
                      height: 35,
                      paddingTop: 10,
                    }}
                  >
                    <View
                      style={[
                        styles.UpdateUIMobileAction,
                        {
                          width: 175,
                        },
                      ]}
                    >
                      <RegularText
                        style={[
                          styles.programActionButtonText,
                          Typography.Label,
                          { color: Colors.black },
                        ]}
                      >
                        {LanguageTranslation(
                          "ACTION_COMPLETE_PENDING",
                          language
                        )}
                      </RegularText>
                      <Pending />
                    </View>
                  </View>
                );
              } else {
                return (
                  <View
                    style={{
                      justifyContent: "center",
                      height: 35,
                    }}
                  >
                    <View
                      style={[
                        styles.UpdateUIMobileAction,
                        {
                          width: 150,
                        },
                      ]}
                    >
                      <RegularText
                        style={[
                          styles.programActionButtonText,
                          Typography.Label,
                          { color: Colors.black, paddingTop: 10 },
                        ]}
                      >
                        {LanguageTranslation(
                          "ACTION_COMPLETE_FOLLOW_UP",
                          language
                        )}
                      </RegularText>
                      <Needfollow />
                    </View>
                  </View>
                );
              }
            } else {
              return (
                <View style={{ height: 47, justifyContent: "center" }}>
                  <RegularText
                    style={[styles.programActionButtonText, Typography.Label]}
                  >
                    Verified
                  </RegularText>
                </View>
              );
            }
          }
        } else {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              return (
                <View
                  style={{
                    height: 35,
                    justifyContent: "center",
                    paddingTop: 10,
                  }}
                >
                  <View style={[styles.UpdateUIMobileAction, { width: 160 }]}>
                    <RegularText
                      style={[
                        styles.programActionButtonText,
                        Typography.Label,
                        { color: Colors.black },
                      ]}
                    >
                      {LanguageTranslation("RETURN_AND_FINISH", language)}
                    </RegularText>
                    <Returnfinish />
                  </View>
                </View>
              );
            }
          } else {
            return (
              <View
                style={{ height: 35, justifyContent: "center", paddingTop: 10 }}
              >
                <View style={styles.UpdateUIMobileAction}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black },
                    ]}
                  >
                    {LanguageTranslation("COMPLETED", language)}
                  </RegularText>
                  <Good />
                </View>
              </View>
            );
          }
        }
      }
    }
  };

  const getColorForAction = (useractionsData: any) => {
    let index = 0;
    if (
      useractionsData?.length > 1 &&
      useractionsData[0]?.complete === false &&
      useractionsData[0]?.actionStarted === null
    ) {
      index = 1;
    }
    if (useractionsData?.length > 0) {
      let actionData = useractionsData[index];
      if (actionData) {
        let colorIs = "transparent";
        if (actionData?.action?.selfVerifiable === false) {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              colorIs = Colors.accentCoral;
            }
          } else {
            if (actionData?.verified === false) {
              if (actionData?.rejected === false) {
                colorIs = Colors.accentYellow;
              } else {
                colorIs = Colors.error;
              }
            } else {
              colorIs = Colors.newGroundGreen;
            }
          }
        } else {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              colorIs = Colors.accentCoral;
            }
          } else {
            colorIs = Colors.parrot;
          }
        }
        return colorIs;
      }
    }
  };
  const isempty = () => {
    if (global.navigation_tap === "ActionFirstScreen") {
      return (
        <View style={styles.emptyListView}>
          <Text style={styles.emptylisttext}>
            It looks like we don’t have any actions that fit your search! Check
            out the paths below, or change your filters to explore other
            options.{" "}
          </Text>
        </View>
      );
    } else {
      return (
        <View style={styles.emptyListViewHome}>
          <Text style={styles.emptylisttextHome}>
            {LanguageTranslation(
              "FEATURED_ACTION_SCREEN_EMPTY_STATE",
              language
            )}
          </Text>
          <Button
            style={styles.congratsBtn}
            label={LanguageTranslation(
              "FEATURED_ACTION_SCREEN_EMPTY_STATE_EXPLORE",
              language
            )}
            labelStyle={styles.ActionExplorebtn}
            onPress={() => {
              navigation.navigate("ActionFirstScreen");
            }}
          />
        </View>
      );
    }
  };

  const getDateAndMonth = (item: any) => {
    const date = moment(item?.action?.endDate).format("DD");
    const mnth = moment(item?.action?.endDate).format("MMM");
    return mnth + "\n" + date;
  };
  return (
    <View>
      {allActionLoading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          style={{ paddingTop: 15 }}
        />
      ) : (
        <FlatList
          horizontal
          data={tracksList || []}
          ListEmptyComponent={isempty}
          bounces={false}
          contentContainerStyle={{ paddingHorizontal: 22 }}
          keyExtractor={(item: { id: string }) => item?.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <>
              {item?.action ? (
                <TouchableOpacity
                  style={{ marginHorizontal: 10 }}
                  onPress={() => handleNavigation(item)}
                >
                  <View
                    style={[styles.morePathMainContainer, { borderRadius: 9 }]}
                  >
                    <ProgressImage
                      renderIndicator={() => (
                        <ActivityIndicator color={Colors.boldGreenGround} />
                      )}
                      style={styles.morePathImage}
                      source={{
                        uri: item?.action?.photo?.url,
                      }}
                      borderRadius={9}
                    />
                    <View
                      style={{
                        position: "absolute",
                        right: 10,
                        top: 10,
                        paddingHorizontal: 15,
                        alignSelf: "flex-end",
                        borderRadius: 10,
                        backgroundColor: getColorForAction(
                          item?.action?.userActions?.nodes
                        ),
                      }}
                    >
                      {getStatusForAction(item?.action?.userActions?.nodes)}
                    </View>
                    {item?.tag === "event" && item?.action?.endDate ? (
                      <View style={{ position: "absolute", top: -1, left: -1 }}>
                        <HalfSun />
                        <Text
                          style={[styles.impactDate, Typography.HeadingMedium]}
                        >
                          {getDateAndMonth(item)}
                        </Text>
                      </View>
                    ) : null}
                    {getCompletorUser(item) ? (
                      <View style={styles.programActionTop}>
                        <WhoCompletedProgram
                          completors={getCompletorUser(item) || []}
                          totalCount={
                            item?.action?.allUserActions?.totalCount ??
                            "undefined"
                          }
                          completed
                        />
                        {item?.action?.timeRequired === null ||
                        (item?.action?.timeRequired?.hours === 0 &&
                          item?.action?.timeRequired?.minutes === 0) ? null : (
                          <Duration
                            icon={<Time />}
                            iconStyle={{
                              tintColor: Colors.lightYellow,
                            }}
                            textStyle={{
                              color: Colors.lightYellow,
                              fontSize: 10,
                              fontFamily: "karla-bold",
                              lineHeight: 16,
                            }}
                            duration={item?.action?.timeRequired ?? "undefined"}
                          />
                        )}
                      </View>
                    ) : null}
                    <Text style={styles.morePathTitle} numberOfLines={2}>
                      {item?.action?.localeStrings?.title}
                    </Text>
                    <RegularText
                      style={[
                        Typography.Bodyregular,
                        {
                          marginTop: 10,
                          paddingHorizontal: 25,
                          color: Colors.white,
                        },
                      ]}
                      numberOfLines={3}
                    >
                      {item?.action?.localeStrings?.discoveryDescription}
                    </RegularText>
                  </View>
                  {/* <View
                  style={{
                    width: 273,
                    height: 50,
                    marginTop: -6,
                    borderBottomRightRadius: 9,
                    borderBottomLeftRadius: 9,
                    backgroundColor: getColorForAction(
                      item?.action?.userActions?.nodes
                    ),
                  }}
                >
                  {getStatusForAction(item?.action?.userActions?.nodes)}
                </View> */}
                </TouchableOpacity>
              ) : null}
            </>
          )}
        />
      )}
    </View>
  );
};
export default TreeListComponent;
