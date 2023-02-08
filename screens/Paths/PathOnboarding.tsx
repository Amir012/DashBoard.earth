import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./Tabs/styles";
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
  AVAILABLE_PATH,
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
  partnerTrackAvaiable,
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
  route: any;
}
const PathOnboarding: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const setLanguageData = useSetRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocaleLeader = useSetRecoilState(LocaleLedaerData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const [selectionModal, setSelectionModal] = useState(false);
  const { Segment } = useSegment();
  const [programsList, setProgramsList] = useState([]);
  const [loadingTrack, setLoadingTrack] = useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setProgrammeJoin = useSetRecoilState(ProgramJoin);
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);

  const subTitle = LanguageTranslation("ALL_PATHS_SUBTITLE", language);
  const allPathTitle = LanguageTranslation(
    "PATHS_NAVIGATION_ALL_PATHS",
    language
  );
  const PathDescription = LanguageTranslation(
    "ALL_PATHS_DESCRIPTION",
    language
  );

  const [availablePath, { data: availAblePartnerTrack }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );

  useEffect(() => {
    if (route?.params?.screenName) {
      analytics.track("onboarding - complete");
      Segment?.cio?.track(loggedInUserId, { name: "onboarding - complete" });
    }
  }, [route]);

  useEffect(() => {
    if (availAblePartnerTrack?.tracks?.totalCount > 0) {
      setPartnerTrackAvaiable(true);
    } else {
      setPartnerTrackAvaiable(false);
    }
  }, [availAblePartnerTrack]);

  const handleNavigation = (item: any) => {
    analytics.track("navigation - programs preview", {
      $track_name: item?.localeStrings?.name,
      $path_owner_name: item?.owner?.displayName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "navigation - programs preview",
      data: {
        "Track Name": item?.localeStrings?.name,
        "Path Owner Name": item?.owner?.displayName,
      },
    });
    navigation.navigate("PathPreviewScreen", { param: item, GroupsData });
  };

  const [getProgramtracks, { data, loading }] = useLazyQuery(
    GET_PROGRAM_TRACKS,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [getGroups, { data: GroupsData }] = useLazyQuery(GET_GROUPS, {
    fetchPolicy: "no-cache",
  });

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  const {
    data: currentuserlocalLeaderData,
    loading: currentuserlocalLeaderLoading,
    error: currentuserlocalLeaderError,
  } = useQuery(IS_CURRENT_USER_MEMBER_OF_ANY_GROUP, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  const [getTrackName, { data: singleTrackdata }] = useLazyQuery(
    GET_SINGLE_TRACK_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [getActionName, { data: singleActiondata }] = useLazyQuery(
    GET_SINGLE_ACTION_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });

  const { data: trackTypeData, loading: trackTypeLoading } = useQuery(
    GET_TRACK_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: objectTypeData, loading: objectTypeLoading } = useQuery(
    GET_OBJECT_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: "network-only",
    }
  );
  useEffect(() => {
    setProgrammeJoin(false);
  });

  useEffect(() => {
    setUserID(loggedInUserId);
    (async () => {
      const selectedLanguage = await AsyncStorage.getItem("Language");
      if (selectedLanguage) {
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
    })();
  }, []);

  React.useEffect(() => {
    if (!currentuserlocalLeaderLoading && currentuserlocalLeaderData) {
      if (currentuserlocalLeaderData?.groupMemberships?.nodes?.length > 0) {
        setLocaleLeader(currentuserlocalLeaderData?.groupMemberships?.nodes);
      }
    }
  }, [
    currentuserlocalLeaderData,
    currentuserlocalLeaderLoading,
    currentuserlocalLeaderError,
  ]);

  useEffect(() => {
    if (languageData && !languageLoading) {
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

  useEffect(() => {
    if (trackTypeData && !trackTypeLoading) {
      var careData = trackTypeData?.trackTypes?.nodes?.find(
        (item: any) => item?.ref === "CARE"
      );
      setTrackTypeData(careData);
    }
  }, [trackTypeData, trackTypeLoading]);

  useEffect(() => {
    if (objectTypeData && !objectTypeLoading) {
      var objectData = objectTypeData?.objectTypes?.nodes;
      setObjectTypeData(objectData);
    }
  }, [objectTypeData, objectTypeLoading]);

  React.useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeData?.userLocationTypes?.nodes);
    }
  }, [locationTypeData, locationTypeLoading]);

  useEffect(() => {
    if (!locationLoading && locationData) {
      const location = {
        type: "Point",
        coordinates: [
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[0],
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[1],
        ],
      };
      setLocation(location);
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      }
      availablePath({
        variables: {
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
      getProgramtracks({
        variables: {
          userId: loggedInUserId,
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
      getGroups({
        variables: {
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
    }
  }, [locationData, locationLoading]);

  useEffect(() => {
    let array: any = [];
    let finalArray: any = [];
    if (!loading && data) {
      data?.tracks?.nodes?.filter((item: any) => {
        let existTrack = array?.find((value: any) => value?.id === item?.id);
        if (!existTrack) {
          if (item?.bounds === undefined || item?.bounds === null) {
            array.push(item);
          }
        }
      });
      array?.map((item: any) => {
        let existTrack = data?.userTracks?.nodes?.find(
          (value: any) => value?.trackId === item?.id
        );
        if (!existTrack) {
          finalArray.push(item);
        }
      });
      finalArray.sort(function (a: any, b: any) {
        return a?.feedOrder - b?.feedOrder;
      });
      setProgramsList([...finalArray]);
      setLoadingTrack(false);
    }
  }, [data, loading]);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      (async () => {
        let trackIdIS = ParamsList?.trackId;
        if (trackIdIS) {
          await getTrackName({ variables: { trackId: trackIdIS } });
          await getActionName({
            variables: { actionId: ParamsList?.actionId },
          });
        }
      })();
    }
  }, [ParamsList]);

  useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      analytics.identify(loggedInUserId);
      if (ParamsList?.trackId) {
        if (programsList?.length > 0) {
          const ProgramData = programsList?.find(
            (item: any) => item?.id == ParamsList?.trackId
          );
          if (ProgramData) {
            navigation.navigate("PathPreviewScreen", {
              param: ProgramData,
              GroupsData,
              deepLink: true,
            });
          } else {
            if (route?.params?.key) {
              analytics.track(
                "deep linking - taken through onboarding to unavailable path message",
                {
                  trackName: singleTrackdata?.track?.name,
                  actionName: singleActiondata?.action?.title,
                }
              );
              Segment?.cio?.track(loggedInUserId, {
                name: "deep linking - taken through onboarding to unavailable path message",
                data: {
                  $track_name: singleTrackdata?.track?.name,
                  $action_name: singleActiondata?.action?.title,
                },
              });
            } else {
              analytics.track("deep linking - unavailable path message", {
                trackName: singleTrackdata?.track?.name,
                actionName: singleActiondata?.action?.title,
              });
              Segment?.cio?.track(loggedInUserId, {
                name: "deep linking - unavailable path message",
                data: {
                  $track_name: singleTrackdata?.track?.name,
                  $action_name: singleActiondata?.action?.title,
                },
              });
            }
            SetBranchDeepLink(true);
            setSelectionModal(true);
          }
        }
      }
    }
  }, [programsList]);

  const flatListHeader = () => {
    return (
      <View>
        <Text style={styles.pathOnboardingHeading}>
          {allPathTitle ? allPathTitle : "All Paths"}
        </Text>
        <View style={styles.pathOnboardingRowView}>
          <Text style={styles.morePathHeadingText}>
            {subTitle ? subTitle : "WHAT’S A PATH?"}
          </Text>
          <Union />
        </View>
        <Text style={styles.pathOnboardingSubHeading}>
          {PathDescription
            ? PathDescription
            : "Pick one or more paths to guide your actions and track your impact."}
        </Text>
      </View>
    );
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

  const checkSvg = (item: any) => {
    return item?.icon?.url.substr(item?.icon?.url.length - 3);
  };

  return (
    <View style={styles.morePathMain}>
      <View style={{ paddingTop: 35 }} />
      {loadingTrack ? (
        <ActivityIndicator color={Colors.boldGreenGround} />
      ) : (
        <View style={styles.morePathScroll}>
          <FlatList
            data={programsList}
            bounces={false}
            contentContainerStyle={{ paddingBottom: 30 }}
            keyExtractor={(item: { id: string }) => item.id}
            ListHeaderComponent={flatListHeader}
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
                    borderTopLeftRadius={15}
                    borderTopRightRadius={15}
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
      <Modal isVisible={selectionModal}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {
              "We’re sorry, this path is not available in your area. Please choose another path where you live."
            }
          </Text>
          <Button
            label="browse paths"
            style={styles.modalBtn}
            onPress={() => setSelectionModal(false)}
          />
        </View>
      </Modal>
    </View>
  );
};
export default PathOnboarding;
