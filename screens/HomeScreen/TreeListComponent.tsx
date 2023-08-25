import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Platform, Pressable } from "react-native";
import { styles } from "./styles";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import HalfSun from "assets/svg/halfSun.svg";
import { useRecoilValue, useSetRecoilState } from "recoil";
import Button from "components/Button";
import {
  actionDetailOpen,
  afterAuthDataState,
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
  home: any;
  afterAuthActionNavigation: any;
}
const TreeListComponent: React.FC<Props> = ({
  navigation,
  tracksList,
  allActionLoading,
  screen,
  home,
  afterAuthActionNavigation,
}) => {
  const setTrackId = useSetRecoilState(TrackId);
  const language = useRecoilValue(LanguageData);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const setUserAction = useSetRecoilState(userActionState);
  const authData = useRecoilValue(afterAuthDataState);
  useEffect(() => {
    if (afterAuthActionNavigation && authData) {
      handleNavigation(authData);
    }
  });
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
      trackId: item?.trackId || item?.trackId,
      id: item?.action?.id || item?.actionId,
      screen: home,
      navigation_screen: screen,
    });
  };
  // const getCompletorUser = (item: any) => {
  //   if (item?.action?.allUserActions?.nodes?.length > 0) {
  //     let array: any = [];
  //     item?.action?.allUserActions?.nodes?.map((a: any) => {
  //       array.push({ ...a.user, id: a.id });
  //     });
  //     return array;
  //   }
  //   return null;
  // };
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
            if (actionData?.actionStarted !== null) {
              return (
                <View style={[styles.updateStatusUI]}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black, paddingRight: 5 },
                    ]}
                  >
                    {LanguageTranslation("RETURN_AND_FINISH", language)}
                  </RegularText>
                  <Returnfinish />
                </View>
              );
            }
          } else {
            if (actionData?.verified === false) {
              if (actionData?.rejected === false) {
                return (
                  <View style={styles.updateStatusUI}>
                    <RegularText
                      style={[
                        styles.programActionButtonText,
                        Typography.Label,
                        { color: Colors.black, paddingRight: 5 },
                      ]}
                    >
                      {LanguageTranslation("ACTION_COMPLETE_PENDING", language)}
                    </RegularText>
                    <Pending />
                  </View>
                );
              } else {
                return (
                  <View style={styles.updateStatusUI}>
                    <RegularText
                      style={[
                        styles.programActionButtonText,
                        Typography.Label,
                        { color: Colors.black, paddingRight: 5 },
                      ]}
                    >
                      {LanguageTranslation(
                        "ACTION_COMPLETE_FOLLOW_UP",
                        language
                      )}
                    </RegularText>
                    <Needfollow />
                  </View>
                );
              }
            } else {
              return (
                <View style={styles.updateStatusUI}>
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
              );
            }
          }
        } else {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              return (
                <View style={[styles.updateStatusUI]}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black, paddingRight: 5 },
                    ]}
                  >
                    {LanguageTranslation("RETURN_AND_FINISH", language)}
                  </RegularText>
                  <Returnfinish />
                </View>
              );
            }
          } else {
            return (
              <View style={styles.updateStatusUI}>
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
              colorIs = Colors.parrot;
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
    if (home === false) {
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
        <View style={styles.emptyListContainer}>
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
        </View>
      );
    }
  };

  const getDateAndMonth = (item: any) => {
    const date = moment(item?.action?.endDate).format("DD");
    const mnth = moment(item?.action?.endDate).format("MMM");
    return mnth + "\n" + date;
  };
  const PressableComponent = Platform.OS === 'android' ? Pressable : TouchableOpacity;

  return (
    <View>
      {allActionLoading ? (
       <View style={styles.loaderContainer}>
         <ActivityIndicator
          color={Colors.boldGreenGround}
          style={{ paddingTop: 15 }}
        />
       </View>
      ) : (
        <FlatList
          horizontal
          data={tracksList || []}
          ListEmptyComponent={isempty}
          bounces={false}
          contentContainerStyle={styles.actionList}
          keyExtractor={(item: { id: string }) => item?.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <>
              {item?.action ? (
                <PressableComponent
                  style={styles.Card_container}
                  onPress={() => handleNavigation(item)}
                >
                  
                  <View
                    style={styles.morePathMainContainer}
                  >
                    <ProgressImage
                      renderIndicator={() => (
                        <ActivityIndicator color={Colors.boldGreenGround} />
                      )}
                      style={styles.morePathImage}
                      source={{
                        uri: item?.action?.photo?.url,
                      }}
                      borderTopLeftRadius={10}
                      borderTopRightRadius={10}
                    />
                    <View
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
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
                    {/* {getCompletorUser(item) ? (
                      <View style={styles.programActionTop}>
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
                    ) : null} */}
                    <Text style={styles.morePathTitle} numberOfLines={2}>
                      {item?.action?.localeStrings?.title}
                    </Text>
                    <RegularText
                      style={[
                        Typography.Bodybold,
                        {
                          marginTop: 10,
                          paddingLeft: 17,
                          paddingRight: 5,
                          color: Colors.white,
                        },
                      ]}
                      numberOfLines={3}
                    >
                      {item?.action?.localeStrings?.discoveryDescription}
                    </RegularText>
                  </View>
                </PressableComponent>
              ) : null}
            </>
          )}
        />
      )}
    </View>
  );
};
export default TreeListComponent;
