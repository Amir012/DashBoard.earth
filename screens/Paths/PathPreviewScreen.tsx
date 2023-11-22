import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { styles } from "./styles";
import BackWhite from "assets/svg/New_Back_button.svg";
import global from "services/global";
import Button from "components/Button";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  deepLinkModal,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserId,
  MemberShipSource,
  organizationJoin,
} from "services/state";
import {
  ADD_GROUP_MEMBERSHIP,
  ADD_USER_TO_PROGRAM,
  GET_PATH_PREVIEW_TRACK,
  GET_SpacificTrackOrder,
  GET_USER_JOINED_TRACKS,
} from "modules/Program";
import { useMutation, useQuery } from "@apollo/client";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import TrackPatners from "components/TrackPatners";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import MarkDown from "components/MarkDown";
import { LanguageTranslation } from "utils/LanguageData";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DefaultUserModal from "components/DefaultUserModal";
import { AppsFlyer } from "constants/AppsFlyer";
import { callBranchWithoutVariable } from "utils/Branch";

interface Props {
  navigation: any;
  route: any;
}

const PathPreviewScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const GroupsData = route?.params?.GroupsData;
  const { Segment } = useSegment();
  const setDeepLinkModal = useSetRecoilState(deepLinkModal);
  const setOrganizationJoin = useSetRecoilState(organizationJoin);
  const [alreadyEnrolled, setAlreadyEnrolled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [trackLoading, setTrackLoading] = React.useState(true);
  const [groupId, setGroupId] = React.useState(null);
  const [anonymousUser, setanonymousUser] = useState<any>();
  const [meTabModal, setmeTabModal] = useState(false);
  const [disabledMe, setDisabledMe] = React.useState(true);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const getMemberShipSource = useRecoilValue<any>(MemberShipSource);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM, {});
  const [createGroupMembership] = useMutation(ADD_GROUP_MEMBERSHIP, {});
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);

  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);

  const { data: trackData } = useQuery(GET_PATH_PREVIEW_TRACK, {
    variables: { trackId: route?.params?.trackId, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    if (
      GroupsData?.groups?.nodes?.length > 0 &&
      trackData?.track?.trackGroups?.nodes?.length > 0
    ) {
      const data = trackData?.track?.trackGroups?.nodes?.find((item: any) =>
        GroupsData?.groups?.nodes?.find(
          (value: any) => item?.group?.id === value?.id
        )
      );
      setGroupId(data?.group?.id);
    }
  }, [GroupsData, trackData]);

  const {
    data: TracksOrder,
    loading: tracksorderloading,
    error,
  } = useQuery(GET_SpacificTrackOrder, {
    variables: { trackId: route?.params?.trackId },
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    if (trackData) {
      const alreadyEnroll = trackData?.userTracks?.nodes?.find(
        (item: any) => item?.trackId === route?.params?.trackId
      );
      if (alreadyEnroll) {
        setDisabledMe(false);
        setAlreadyEnrolled(true);
        global.navigation_tap = "ActionFirstScreen";
        navigation.navigate("ProgramsDetail", {
          ownerId: trackData?.track?.ownerId,
          trackId: trackData?.track?.id,
          trackItem: trackData,
        });
        setTrackLoading(false);
      } else {
        setDisabledMe(false);
        setAlreadyEnrolled(false);
        setTrackLoading(false);
      }
    }
  }, [trackData]);

  useEffect(() => {
    if (trackData && TracksOrder) {
      analytics.track("path_preview_visited", {
        track_name: trackData?.track?.localeStrings?.name,
        view_source: ParamsList?.trackId ? "deep_link" : getMemberShipSource,
        track_feed_order: TracksOrder?.track?.feedOrder,
        track_data_tags: TracksOrder?.track?.dataTags,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "path_preview_visited",
        data: {
          track_name: trackData?.track?.localeStrings?.name,
          view_source: ParamsList?.trackId ? "deep_link" : getMemberShipSource,
          track_feed_order: TracksOrder?.track?.feedOrder,
          track_data_tags: TracksOrder?.track?.dataTags,
        },
      });
    }
  }, [trackData?.track, TracksOrder]);

  const handleGetStarted = async () => {
    if (anonymousUser) {
      setmeTabModal(true);
      global.deepLinkFollow = false;
    } else {
      setLoading(true);
      setDisabledMe(false);
      if (alreadyEnrolled) {
        setLoading(false);
        navigateToPathDetail();
      } else {
        createUserMembershipFortrack({
          variables: {
            trackId: trackData?.track?.id,
            userId: loggedInUserId,
            joinedAt: new Date(),
          },
          refetchQueries: [GET_USER_JOINED_TRACKS],
        })
          .then((response) => {
            if (groupId) {
              createGroupMembership({
                variables: { userId: loggedInUserId, groupId },
              });
            }
            setLoading(false);
            setDisabledMe(false);
            analytics.track("path_joined", {
              track_name: trackData?.track?.name,
              track_owner: trackData?.track?.owner?.displayName,
              membership_source:
                ParamsList?.trackId && !hasBranchDeepLinkValue
                  ? "deep_link"
                  : getMemberShipSource,
              track_feed_order: TracksOrder?.track?.feedOrder,
              track_data_tags: TracksOrder?.track?.dataTags,
            });
            Segment?.cio?.track(loggedInUserId, {
              name: "path_joined",
              data: {
                track_name: trackData?.track?.name,
                track_owner: trackData?.track?.owner?.displayName,
                membership_source:
                  ParamsList?.trackId && !hasBranchDeepLinkValue
                    ? "deep_link"
                    : getMemberShipSource,
                track_feed_order: TracksOrder?.track?.feedOrder,
                track_data_tags: TracksOrder?.track?.dataTags,
              },
            });
            let dataIs = {
              track_name: trackData?.track?.name,
            };
            callBranchWithoutVariable("path_joined", dataIs);
            const eventName = "path_joined";
            const eventValues = { track_name: trackData?.track?.name };
            AppsFlyer(eventName, eventValues);
            if (hasBranchDeepLinkValue === false && ParamsList?.trackId) {
              setOrganizationJoin(true);
              navigateToPathDetail();
              setDeepLinkModal(true);
            } else if (
              hasBranchDeepLinkValue === false &&
              ParamsList?.orgHomePage
            ) {
              setOrganizationJoin(true);
              navigateToPathDetail();
              setDeepLinkModal(true);
            } else {
              setDeepLinkModal(false);
              navigateToPathDetail();
            }
          })
          .catch((error) => {
            setLoading(false);
            setDisabledMe(false);
          });
      }
    }
  };

  const navigateToPathDetail = () => {
    navigation.navigate("ProgramsDetail", {
      ownerId: trackData?.track?.ownerId,
      trackId: trackData?.track?.id,
      trackItem: trackData,
    });
  };

  const handleBack = () => {
    if (
      ParamsList?.trackId &&
      !ParamsList?.orgHomePage &&
      hasBranchDeepLinkValue == false
    ) {
      global.deepLinkBackClick = true;
      navigation.navigate("ActionFirstScreen");
    } else {
      if (route?.params?.previousScreen) {
        navigation.pop();
      } else {
        navigation.navigate("ActionFirstScreen");
      }
    }
    global.moreTabClicked = false;
    SetBranchDeepLink(true);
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
  return (
    <View style={{ flex: 1 }}>
      {trackLoading ? (
        <ActivityIndicator
          style={styles.loading}
          color={Colors.midGreen}
          size="small"
        />
      ) : (
        <SafeAreaView style={styles.previewMain}>
          <ScrollView
            style={styles.previewScroll}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={{ flex: 1 }}>
              <TouchableOpacity
                style={styles.previewBackButton}
                onPress={handleBack}
              >
                <BackWhite width={25} />
              </TouchableOpacity>
              <View>
                <Text style={[styles.trackTitleText]} numberOfLines={2}>
                  {trackData?.track?.localeStrings?.name}
                </Text>
                <ProgressImage
                  renderIndicator={() => (
                    <ActivityIndicator
                      color={Colors.primaryGround900}
                      style={{ justifyContent: "center" }}
                    />
                  )}
                  resizeMode="stretch"
                  borderRadius={18}
                  style={styles.trackImage}
                  source={{ uri: trackData?.track?.photo?.url }}
                />
              </View>
              {getPartnerUser(trackData?.track, "TrackPatners")?.length > 1 ? (
                <View>
                   <Text style={[styles.partnerTitleText]}>
                      {`${LanguageTranslation(
                        "PATH_IN_PARTNERSHIP",
                        language
                      )}`}
                    </Text>
                <View
                  style={{
                    marginTop:46,
                  }}
                >
                  <TrackPatners
                    labelStyle={[
                      { color: Colors.boldBlue, textTransform: "capitalize" },
                      Typography.memberText,
                    ]}
                    containerStyle={{ marginRight: 23 }}
                    imageStyle={{ marginRight: 21 }}
                    completors={getPartnerUser(
                      trackData?.track,
                      "TrackPatners"
                    )}
                    members
                    totalCount={
                      trackData?.track?.userTracks?.totalCount ?? "undefined"
                    }
                  />
                </View>
                </View>
              ) : (
                <View>
                 <Text style={[styles.partnerTitleText]}>
                      {`${LanguageTranslation("WITH", language)} ${
                        trackData?.track?.owner?.displayName
                      }`}
                    </Text>
                  {trackData?.track?.owner?.profilePicture?.url ? (
                    <View style={styles.indicatorView}>
                      <ProgressImage
                        renderIndicator={() => (
                          <ActivityIndicator color={Colors.warmNaturalType} />
                        )}
                        borderRadius={100}
                        style={styles.animatedImage}
                        source={{
                          uri: trackData?.track?.owner?.profilePicture?.url,
                        }}
                      />
                    </View>
                  ) : null}
                </View>
              )}
            </View>
            <View style={{ marginTop: 32, paddingHorizontal: 22 }}>
              <MarkDown
                description={
                  trackData?.track?.localeStrings?.richDescription ??
                  "undefined"
                }
              />
            </View>
            {!loading ? (
              <Button
                style={styles.previewBtn}
                disabled={disabledMe}
                labelStyle={styles.buttonLabel}
                label={
                  LanguageTranslation("JOIN_PATH", language) || "Join path"
                }
                onPress={handleGetStarted}
              />
            ) : (
              <ActivityIndicator
                style={styles.previewBtn}
                color={Colors.warmNaturalType}
                size="small"
              />
            )}
          </ScrollView>
        </SafeAreaView>
      )}
    </View>
  );
};
export default PathPreviewScreen;
