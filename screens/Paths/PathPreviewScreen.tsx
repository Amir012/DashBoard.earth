import React, { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import { mdStyles, styles } from "./styles";
import BackWhite from "assets/svg/BackWhite.svg";
import Button from "components/Button";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  deepLinkModal,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  MemberShipSource,
  organizationJoin,
} from "services/state";
import {
  ADD_GROUP_MEMBERSHIP,
  ADD_USER_TO_PROGRAM,
  FILTERD_TRACKS_ACTION_LIST,
  GET_All_Track_and_Action,
  GET_SpacificTrackOrder,
  GET_USER_JOINED_TRACKS,
  GET_USER_PROGRAM_TRACKS,
} from "modules/Program";
import { useMutation, useQuery } from "@apollo/client";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import * as Notifications from "expo-notifications";
import TrackPatners from "components/TrackPatners";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import Markdown from "react-native-markdown-display";
import { LanguageTranslation } from "utils/LanguageData";
import { Item } from "react-native-paper/lib/typescript/components/List/List";

interface Props {
  navigation: any;
  route: any;
}

const PathPreviewScreen: React.FC<Props> = ({ navigation, route }) => {
  console.log(route?.id)
  console.log(route?.params?.data?.id)
  console.log(route?.params?.data)
  const language = useRecoilValue(LanguageData);
  const choose = LanguageTranslation("CHOOSE", language);
  const Data = route?.params?.param;
  const GroupsData = route?.params?.GroupsData;
  const { Segment } = useSegment();
  const setDeepLinkModal = useSetRecoilState(deepLinkModal);
  const setOrganizationJoin = useSetRecoilState(organizationJoin);
  const [alreadyEnrolled, setAlreadyEnrolled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [groupId, setGroupId] = React.useState(null);
  const [disabledMe, setDisabledMe] = React.useState(true);
  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const getMemberShipSource = useRecoilValue<any>(MemberShipSource);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM, {});
  const [createGroupMembership] = useMutation(ADD_GROUP_MEMBERSHIP, {});
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);

  React.useEffect(() => {
    if (
      GroupsData?.groups?.nodes?.length > 0 &&
      Data?.trackGroups?.nodes?.length > 0
    ) {
      const data = Data?.trackGroups?.nodes?.find((item: any) =>
        GroupsData?.groups?.nodes?.find(
          (value: any) => item?.group?.id === value?.id
        )
      );
      setGroupId(data?.group?.id);
    }
  }, [GroupsData]);
  const {
    data: TracksOrder,
    loading: tracksorderloading,
    error,
  } = useQuery(GET_SpacificTrackOrder, {
    variables: { trackId: Data?.id },
    fetchPolicy: "network-only",
  });
  const {
    data: trackData,
    loading: trackLoading,
    error: trackError,
  } = useQuery(GET_USER_PROGRAM_TRACKS, {
    variables: { trackId: Data?.id, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    if (trackData) {
      const alreadyEnroll = trackData?.userTracks?.nodes?.find(
        (item: any) => item?.userId === loggedInUserId
      );
      if (alreadyEnroll) {
        setDisabledMe(false);
        setAlreadyEnrolled(true);
      } else {
        setDisabledMe(false);
        setAlreadyEnrolled(false);
      }
    }
  }, [trackData]);
  useEffect(() => {
    if (Data && TracksOrder) {
      analytics.track("path_preview_visited", {
        track_name: Data?.localeStrings?.name,
        view_source: ParamsList?.trackId ? "deep_link" : getMemberShipSource,
        track_feed_order: TracksOrder?.track?.feedOrder,
        track_data_tags: TracksOrder?.track?.dataTags,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "path_preview_visited",
        data: {
          track_name: Data?.localeStrings?.name,
          view_source: ParamsList?.trackId ? "deep_link" : getMemberShipSource,
          track_feed_order: TracksOrder?.track?.feedOrder,
          track_data_tags: TracksOrder?.track?.dataTags,
        },
      });
    }
  }, [Data, TracksOrder]);

  const handleGetStarted = async () => {
    setLoading(true);
    setDisabledMe(false);
    if (alreadyEnrolled) {
      setLoading(false);
      navigation.navigate("PathDiscoverScreen");
    } else {
      createUserMembershipFortrack({
        variables: {
          trackId: Data?.id,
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
            track_name: Data?.name,
            track_owner: Data?.owner?.displayName,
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
              track_name: Data?.name,
              track_owner: Data?.owner?.displayName,
              membership_source:
                ParamsList?.trackId && !hasBranchDeepLinkValue
                  ? "deep_link"
                  : getMemberShipSource,
              track_feed_order: TracksOrder?.track?.feedOrder,
              track_data_tags: TracksOrder?.track?.dataTags,
            },
          });
          if (hasBranchDeepLinkValue === false && ParamsList?.trackId) {
            setOrganizationJoin(true);
            navigation.replace("Root", {
              screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
              params:{
                screen:"ProgramsDetail",
                params:{
                  ownerId: route?.params?.data?.ownerId,
                  trackId: route?.params?.data?.id,
                  trackItem: route?.params?.data,
                  previousScreen: "ProgramCongrats",
                }
              }
            });
            setDeepLinkModal(true);
          } else if (
            hasBranchDeepLinkValue === false &&
            ParamsList?.orgHomePage
          ) {
            setOrganizationJoin(true);
            navigation.replace("Root", {
              screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
              params:{
                screen:"ProgramsDetail",
                params:{
                  ownerId: route?.params?.data?.ownerId,
                  trackId: route?.params?.data?.id,
                  trackItem: route?.params?.data,
                  previousScreen: "ProgramCongrats",
                }
              }
            });
            setDeepLinkModal(true);
          } else {
            setDeepLinkModal(false);
            navigation.replace("Root", {
              screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
              params:{
                screen:"ProgramsDetail",
                params:{
                  trackId: route?.id,
                  ownerId: item?.ownerId,
                  trackItem: item,
                }
              }
            });
          }
          33;
        })
        .catch((error) => {
          setLoading(false);
          setDisabledMe(false);
        });
    }
    NotificationPermision();
  };

  const NotificationPermision = async () => {
    let permission: any;
    let token: any;
    let platform: any = Platform.OS;
    try {
      permission = await Notifications.requestPermissionsAsync();
      token = (await Notifications.getDevicePushTokenAsync()).data;
    } catch (error) {
      //There is nothing to do for this case till now
    }
    if (permission?.status === "granted") {
      analytics.getPeople().set({
        push_token: token || "",
        notifications_setting: "yes",
      });
      analytics.track("notification_setting", {
        notifications_setting: "yes",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "notification_setting",
        data: {
          notifications_setting: "yes",
        },
      });
      Segment?.cio?.identify(loggedInUserId, {
        notifications_setting: "yes",
        push_token: token || "",
        email: loggedInUserEmail,
      });
      Segment?.cio?.addDevice(loggedInUserId, token, platform, {
        primary: true,
      });
    } else if (permission?.status === "denied") {
      analytics.getPeople().set({
        push_token: token || "",
        notifications_setting: "no",
      });
      analytics.track("notification_setting", {
        notifications_setting: "no",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "notification_setting",
        data: {
          notifications_setting: "no",
        },
      });
      Segment?.cio?.identify(loggedInUserId, {
        notifications_setting: "no",
        push_token: token || "",
        email: loggedInUserEmail,
      });
    }
  };

  const handleBack = () => {
    if (
      ParamsList.trackId &&
      !ParamsList.orgHomePage &&
      hasBranchDeepLinkValue == false
    ) {
      navigation.navigate("ActionFirstScreen");
    } else {
      navigation.pop();
    }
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

  const windowWidth = Dimensions.get("window").width;
  return (
    <View style={styles.previewMain}>
      <ScrollView
        style={styles.previewScroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {Data?.localeStrings?.name?.length >= 21 ? (
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator
                color={Colors.boldGreenGround}
                style={{ marginTop: 180 }}
              />
            )}
            style={styles.trackImageOne}
            source={{ uri: Data?.photo?.url }}
          />
        ) : (
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator
                color={Colors.boldGreenGround}
                style={{ marginTop: 180 }}
              />
            )}
            style={styles.trackImage}
            source={{ uri: Data?.photo?.url }}
          />
        )}
        {windowWidth < 390 ? (
          <>
            {Data?.localeStrings?.name?.length >= 21 ? (
              <Image
                source={require("../../assets/images/previewBackground.png")}
                style={styles.previewHeaderImageOne}
              />
            ) : (
              <Image
                source={require("../../assets/images/previewBackground.png")}
                style={styles.previewHeaderImage}
              />
            )}
          </>
        ) : (
          <>
            {Data?.localeStrings?.name?.length >= 21 ? (
              <Image
                source={require("../../assets/images/previewBackground.png")}
                style={styles.previewHeaderImageOne}
              />
            ) : (
              <Image
                source={require("../../assets/images/previewBackground.png")}
                style={styles.previewHeaderImage}
              />
            )}
          </>
        )}
        <Image
          source={require("../../assets/images/previewBackground.png")}
          style={styles.previewHeaderImage}
        />
        <View style={{ position: "absolute", top: 0 }}>
          <TouchableOpacity
            style={styles.previewBackButton}
            onPress={handleBack}
          >
            <BackWhite width={24} />
          </TouchableOpacity>
          {getPartnerUser(Data, "TrackPatners")?.length > 1 ? (
            <View style={styles.positionView}>
              <Text style={[styles.trackTitleText]} numberOfLines={2}>
                {Data?.localeStrings?.name}
              </Text>
              {getPartnerUser(Data, "TrackPatners")?.length > 1 ? (
                <Text style={[styles.partnerTitleText]}>
                  {`${LanguageTranslation("PATH_IN_PARTNERSHIP", language)}`}
                </Text>
              ) : (
                <Text style={[styles.partnerTitleText]}>
                  {`${LanguageTranslation("WITH", language)}`}
                </Text>
              )}
            </View>
          ) : (
            <View style={styles.positionView}>
              <Text style={[styles.trackTitleText]} numberOfLines={2}>
                {Data?.localeStrings?.name}
              </Text>

              <Text style={[styles.partnerTitleText]}>
                {`${LanguageTranslation("WITH", language)} ${
                  Data?.owner?.displayName
                }`}
              </Text>
            </View>
          )}
          {getPartnerUser(Data, "TrackPatners")?.length > 0 ? (
            <View
              style={{
                marginTop: Data?.localeStrings?.name?.length >= 21 ? 56 : 46,
              }}
            >
              <TrackPatners
                labelStyle={[
                  { color: Colors.boldBlue, textTransform: "capitalize" },
                  Typography.memberText,
                ]}
                containerStyle={{ marginRight: 23 }}
                imageStyle={{ marginRight: 23 }}
                completors={getPartnerUser(Data, "TrackPatners")}
                members
                totalCount={Data?.userTracks?.totalCount ?? "undefined"}
              />
            </View>
          ) : (
            <>
              {Data?.owner?.profilePicture?.url ? (
                <View style={styles.indicatorView}>
                  <ProgressImage
                    renderIndicator={() => (
                      <ActivityIndicator color={Colors.warmNaturalType} />
                    )}
                    borderRadius={100}
                    style={styles.animatedImage}
                    source={{ uri: Data?.owner?.profilePicture?.url }}
                  />
                </View>
              ) : null}
            </>
          )}
        </View>
        <View style={{ marginTop: 41 }}>
          <Markdown style={mdStyles}>
            {Data?.localeStrings?.richDescription ?? "undefined"}
          </Markdown>
        </View>
        {!loading ? (
          <Button
            style={styles.previewBtn}
            disabled={disabledMe}
            labelStyle={{ color: Colors.primaryGround900 }}
            label={`${choose ? choose : "CHOOSE"} ${Data?.localeStrings?.name}`}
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
    </View>
  );
};
export default PathPreviewScreen;
