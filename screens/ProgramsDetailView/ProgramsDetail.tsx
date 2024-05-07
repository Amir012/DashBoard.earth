import {
  FlatList,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Platform,
  StatusBar,
} from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import { styles } from "./styles";
import * as React from "react";
import { useQuery, useMutation, useLazyQuery } from "@apollo/client";
import Colors from "../../constants/Colors";
import { ActivityIndicator } from "react-native-paper";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import global from "services/global";
import Backbutton from "../../assets/svg/BackButtonWhiteCircle.svg";
import {
  BranchParamsList,
  hasBranchDeepLink,
  JoinNewPath,
  LanguageData,
  MemberShipSource,
  ObjectArrayList,
  ObjectTypeData,
  OwnerID,
  PartnerData,
  TrackId,
  TrackTypeData,
  userActionState,
  UserSavedLocation,
} from "services/state";
import { useSetRecoilState } from "recoil";
import {
  ADD_USER_TO_PROGRAM,
  GET_PROGRAM_IMPACTS_LIST,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_USER_MEMBERSHIP,
  GET_USER_PROGRAM_TRACKS,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_MEMBERS,
} from "modules/Program";
import { LoggedInUserId } from "../../services/state";
import { useRecoilValue } from "recoil";
import { countValue, ProgramImpact } from "./ProgramRefectorFunction";
import WhoCompleted from "screens/ActionScreen/components/WhoCompleted";
import { useFocusEffect } from "@react-navigation/native";
import { MatureTreeRecuringCA } from "./components/subComponents/RecurringCareAction";
import { getRecurringDay } from "./components/subComponents/DateDisplay";
import {
  CallDeepLinkAnalytic,
  getTrackList,
} from "./components/subComponents/DetailRefactoring";
import ProgramDetailActionCard from "./components/ProgramDetailActionCard";
import TrackPatners from "components/TrackPatners";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { GET_TRACK_NAME } from "modules/Actions";
import useSetLocation from "hooks/useSetLocation";

interface Props {
  route: any;
  navigation: any;
}

const ProgramsDetail: React.FC<Props> = ({ navigation, route }) => {
  const { trackId, ownerId, deepLink } = route?.params;
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const partnerData = useRecoilValue(PartnerData);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setTrackId = useSetRecoilState(TrackId);
  const SetuserActionState = useSetRecoilState(userActionState);
  const getMemberShipSource = useRecoilValue<any>(MemberShipSource);
  const [trackDetail, setTrackDetail] = React.useState<any>([]);
  const [impactDataArray, setImpactDataArray] = React.useState([]);
  const [displayOwner, setDisplayOwner] = React.useState("");
  const [goodToKnowList, setGoodToKnowList] = React.useState([]);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const [completeActionsData, setCompleteActionsData] = React.useState<any>([]);
  const [getspecificindex, setGetspecificindex] = React.useState(-1);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const trackTypeData = useRecoilValue<any>(TrackTypeData);
  const objectTypeData = useRecoilValue<any>(ObjectTypeData);
  const userLocation = useRecoilValue(UserSavedLocation);
  const language = useRecoilValue(LanguageData);
  const [colorProps, setColorProps] = React.useState(null);
  const [loadingData, setLoadingData] = React.useState(true);
  const [indexState, setIndexState] = React.useState(0);
  const ref = React.useRef<FlatList>(null);
  const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM);
  const setJoinNewPath = useSetRecoilState(JoinNewPath);

  useSetLocation();

  React.useEffect(() => {
    if (route?.params?.previousScreen === "ProgramCongrats") {
      setJoinNewPath(true);
    }
  }, [route]);

  const { data, loading } = useQuery(GET_PROGRAM_TRACK_ACTIONS, {
    variables: { trackId, userId: loggedInUserId, location: userLocation },
    fetchPolicy: "network-only",
  });

  const { data: TrackMemberData } = useQuery(GET_PROGRAM_TRACK_MEMBERS, {
    variables: { trackId },
    fetchPolicy: "network-only",
  });

  const { data: trackData } = useQuery(GET_USER_PROGRAM_TRACKS, {
    variables: { trackId, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  const [getObjectCareAction, { data: TreesData, loading: TreesLoading }] =
    useLazyQuery(GET_PROGRAM_OBJECT_CARE_ACTIONS, {
      fetchPolicy: "network-only",
    });

  React.useEffect(() => {
    if (loading) {
      setLoadingData(true);
    }
  }, [loading]);

  React.useEffect(() => {
    if (!loading && data) {
      getObjectCareAction({
        variables: {
          trackId,
          userId: loggedInUserId,
          typeId: trackTypeData?.id,
          ownerId: data?.track?.ownerId,
        },
      });
    }
  }, [data, loading]);
  React.useEffect(() => {
    if (hasBranchDeepLinkValue === false) {
      if (ParamsList?.actionId) {
        const TrackactionIdData = data?.track?.trackActions?.nodes?.find(
          (item: any) => item?.actionId == ParamsList?.actionId
        );
        if (TrackactionIdData) {
          navigation.navigate("ActionScreenNew", {
            trackTitle: TrackactionIdData?.track?.name,
            id: ParamsList?.actionId,
            trackId: TrackactionIdData?.trackId,
            dataTags: "",
            deepLinkData: "",
          });
        }
      }
    }
  }, [data]);
  const { data: impactData, loading: impactLoading } = useQuery(
    GET_PROGRAM_IMPACTS_LIST,
    {
      variables: { trackId },
      fetchPolicy: "network-only",
    }
  );

  const { data: memberData, loading: memberLoading } = useQuery(
    GET_USER_MEMBERSHIP,
    {
      variables: { id: loggedInUserId },
      fetchPolicy: "network-only",
    }
  );

  React.useEffect(() => {
    setOwnerId(ownerId);
    setTrackId(trackId);
  }, [trackId, ownerId]);

  const recuringCareAction = () => {
    if (TreesData?.track?.objects?.totalCount > 0) {
      let isToday = false;
      let array = [];
      let combindedArray = [];
      array = [...goodToKnowList];
      const MatureTreeSata: any = MatureTreeRecuringCA(
        objectTypeData,
        TreesData
      );
      const { matureActionsArray } = MatureTreeSata;
      combindedArray = [...matureActionsArray];
      array = [...array, ...matureActionsArray];
      combindedArray?.map((item, index) => {
        if (
          !isToday &&
          ["Now", "Today"].includes(getRecurringDay(item, TreesData))
        ) {
          isToday = true;
          setGetspecificindex(index);
        }
      });
      setCompleteActionsData([...array]);
    }
  };

  React.useEffect(() => {
    if (
      getspecificindex >= 0 &&
      completeActionsData?.length > goodToKnowList?.length
    ) {
      ref.current?.scrollToIndex({
        index: goodToKnowList?.length + getspecificindex,
        viewPosition: 0.4,
        animated: true,
      });
    } else {
      if (completeActionsData?.length > 0) {
        ref.current?.scrollToIndex({
          index: indexState,
          viewPosition: 0.4,
          animated: true,
        });
      }
    }
  }, [setGetspecificindex, completeActionsData]);

  React.useEffect(() => {
    SetuserActionState(true);
    if (!TreesLoading && TreesData && goodToKnowList) {
      setObjectList(null);
      recuringCareAction();
    }
  }, [TreesData, TreesLoading, goodToKnowList]);

  React.useEffect(() => {
    if (impactData && !impactLoading) {
      setImpactDataArray(ProgramImpact(impactData));
    }
  }, [impactData]);

  useFocusEffect(
    React.useCallback(() => {
      setObjectList(null);
      setTimeout(() => {
        recuringCareAction();
      }, 600);
    }, [setGoodToKnowList])
  );

  React.useEffect(() => {
    if (trackData?.userTracks?.nodes?.length === 0) {
      createUserMembershipFortrack({
        variables: { trackId, userId: loggedInUserId },
      });
    }
  }, [trackData]);

  React.useEffect(() => {
    if (!loading && data?.track && trackId) {
      let dataTags = data?.track?.dataTags;
      let color = dataTags?.find((s: any) => s.includes("color"));
      setColorProps(color?.substr(color.length - 7));
      setTrackDetail(data?.track);
      setDisplayOwner(data?.track?.owner?.displayName);
      setTrackList(data?.track?.trackActions?.nodes);
    }
  }, [data, loading]);

  React.useEffect(() => {
    if (deepLink) {
      CallDeepLinkAnalytic(memberData, loggedInUserId);
    }
  }, [memberData, memberLoading]);

  const setTrackList = (OrgListValue: any) => {
    let data: any = getTrackList(OrgListValue);
    setGoodToKnowList(data?.arrayValue);
    setCompleteActionsData(data?.arrayValue);
    setLoadingData(data?.loading);
    setIndexState(data?.index);
  };

  const ParamsList = useRecoilValue<any>(BranchParamsList);
  const { Segment } = useSegment();

  React.useEffect(() => {
    if (data?.track) {
      analytics.track("path_detail_viewed", {
        track_name: data?.track?.name,
        track_owner: data?.track?.owner?.displayName,
        track_data_tags: data?.track?.dataTags,
        track_feed_order: data?.track?.feedOrder,
        view_source: ParamsList?.trackId ? "deep_link" : getMemberShipSource,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "path_detail_viewed",
        data: {
          track_name: data?.track?.name,
          track_owner: data?.track?.owner?.displayName,
          track_data_tags: data?.track?.dataTags,
          track_feed_order: data?.track?.feedOrder,
          view_source: ParamsList?.trackId ? "deep_link" : getMemberShipSource,
        },
      });
    }
  }, [data]);

  const handleBack = () => {
    global.Programsdetail_navigation = "";
    global.meTabClicked = false;
    if (navigation.getState()?.index === 1 || global.moreTabClicked) {
      if (global.moreTabClicked) {
                navigation.replace("Root", {
          screen: "Me",
          params: {
            screen: "PathDiscoverScreen",
          },
        });
        global.meTabClicked = true;
      } else {
        if (global.navigation_tap === "ActionFirstScreen") {
                    global.meTabClicked = true;
          navigation.navigate(global.navigation_tap);
        } else {
          navigation.goBack();
        }
        global.afterAuth = true;
      }
      global.moreTabClicked = false;
    } else {
      // navigation.replace("PathDiscoverScreen");   //PathDiscoverScreen replace with Root
      if (global.navigation_tap === "ActionFirstScreen") {
                global.meTabClicked = true;
        global.afterAuth = true;
        navigation.navigate(global.navigation_tap);
      } else if (global.navigation_tap === "LocalPartners") {
                navigation.goBack();
      } else if (global.navigation_tap === "HomeScreen") {
                navigation.replace("Root", {
          screen: global.navigation_tap,
          params: {
            screen: "HomeScreen",
          },
        });
      } else {
        global.meTabClicked = true;
        global.afterAuth = true;
        navigation.replace("TrackingRoot", {
          screen: "Explore",
        });
      }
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

  return (
    <View style={styles.containerView}>
      <StatusBar barStyle="light-content" />
      {!loadingData ? (
        <View style={{ flex: 1 }}>
          <View style={styles.back_button}>
            <TouchableOpacity
              style={styles.BackButton_Container}
              onPress={handleBack}
            >
              <Backbutton width={25} color={Colors.black} />
            </TouchableOpacity>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            alwaysBounceVertical={false}
            bounces={false}
            style={styles.scrollView}
          >
            <View>
               <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator color={Colors.primaryGround900} />
            )}
            style={styles.image_style}
            source={{ uri: trackDetail?.photo?.url }}
          />
              {data?.track?.partnerTrue?.nodes?.length > 0 ? (
                <View>
                  <TrackPatners
                    labelStyle={[
                      { color: Colors.boldBlue, textTransform: "capitalize" },
                      Typography.memberText,
                    ]}
                    imageStyle={{ height: 40, width: 40 }}
                    Viewstyle={styles.Image_view_Container}
                    completors={getPartnerUser(data?.track, "TrackPatners")}
                    members
                    totalCount={
                      data?.track?.partnerTrue?.totalCount ?? "undefined"
                    }
                  />
                </View>
              ) : (
                <>
                  {trackDetail?.owner?.profilePicture?.url ? (
                    <View style={styles.indicatorView}>
                      <ProgressImage
                        renderIndicator={() => (
                          <ActivityIndicator color={Colors.warmNaturalType} />
                        )}
                        borderRadius={100}
                        style={styles.animatedImage}
                        source={{
                          uri: trackDetail?.owner?.profilePicture?.url,
                        }}
                      />
                    </View>
                  ) : null}
                </>
              )}
              <View style={{ marginTop: 12, paddingHorizontal: 20 }}>
                <Text style={[styles.descriptionText, Typography.Label]}>
                  {getPartnerUser(data?.track, "TrackPatners")?.length > 1
                    ? LanguageTranslation("PATH_IN_PARTNERSHIP", language)
                    : `${LanguageTranslation(
                        "WITH",
                        language
                      )} ${displayOwner}`}
                </Text>
                <Text
                  style={[styles.titleText, Typography.gilroy_semibold_32_38]}
                  numberOfLines={3}
                >
                  {trackDetail?.localeStrings?.name}
                </Text>
              </View>
            </View>
            <View
              style={{
                marginTop: data?.track?.partnerTrue?.nodes?.length > 0 ? 8 : 8,
              }}
            >
              {TrackMemberData?.track?.userTracks?.totalCount > 0 && (
                <View
                  style={{
                    marginHorizontal: 26,
                    alignItems: "flex-start",
                  }}
                >
                  <WhoCompleted
                     labelStyle={[
                      {
                        color: Colors.primaryGround900,
                        textTransform: "capitalize",
                      },
                      Typography.forget_passoword,
                    ]}
                    completors={getPartnerUser(TrackMemberData, "WhoCompleted")}
                    members
                    trackstyle={true}
                    totalCount={
                      TrackMemberData?.track?.userTracks?.totalCount ??
                      "undefined"
                    }
                  />
                </View>
              )}
              <View style={{ paddingHorizontal: 20 }}>
                <WhoCompleted
                  labelStyle={[
                    {
                      color: Colors.primaryGround900,
                      textTransform: "capitalize",
                    },
                    Typography.forget_passoword,
                  ]}
                  completors={getPartnerUser(
                    TrackMemberData?.track,
                    "WhoCompleted"
                  )}
                  members
                  trackstyle={true}
                  totalCount={
                    TrackMemberData?.track?.userTracks?.totalCount ??
                    "undefined"
                  }
                />
              </View>
            </View>
            
              {impactDataArray?.length > 0 ? (
                <>
                  <View style={styles.infoView}>
                    <Text style={styles.box_track_title} numberOfLines={1}>
                      {trackDetail?.localeStrings?.name}
                    </Text>
                    <Text style={styles.ImpactAction} numberOfLines={1}>
                      {LanguageTranslation("IMPACT_FROM_ACTIONS", language)}
                    </Text>
                    <FlatList
                      horizontal={true}
                      bounces={false}
                      scrollEnabled={false}
                      contentContainerStyle={{
                        paddingHorizontal: 14,
                        flex: 1,
                        justifyContent: "space-evenly",
                      }}
                      showsHorizontalScrollIndicator={false}
                      data={impactDataArray}
                      renderItem={({ item }: any) => (
                        <View style={{ marginTop: 18, marginLeft: 6 }}>
                          <Text style={styles.infoNumbers}>
                            {countValue(item)}
                          </Text>
                          <Text style={[styles.infoDetail]} numberOfLines={3}>
                            {item?.localeStrings?.description}
                          </Text>
                        </View>
                      )}
                      keyExtractor={(item: any) => item?.id}
                    />
                  </View>
                </>
              ) : (
                <></>
              )}
            
            {completeActionsData?.length > 0 && (
              <View
                style={{
                  backgroundColor: Colors.fff_white,
                  marginTop: impactDataArray?.length > 0 ? 21 : 2,
                  marginBottom: 18,
                }}
              >
                <Text
                  style={[
                    styles.projectTitle,
                    Typography.giloryExtraBold_24_line17,
                  ]}
                >
                  {LanguageTranslation("TAKE_ACTION", language)}
                </Text>
                <Text
                  style={[
                    styles.projectDes,
                    Typography.gilorymedium_16_line_20,
                  ]}
                >
                  {trackDetail?.localeStrings?.description}
                </Text>
                <ProgramDetailActionCard
                  reference={ref}
                  trackName={trackDetail?.localeStrings?.name}
                  navigation={navigation}
                  completeActionsData={completeActionsData}
                  trackId={trackId}
                  ownerId={ownerId}
                  setOwnerId={setOwnerId}
                  setTrackId={setTrackId}
                  trackDetail={trackDetail}
                  data={data}
                  setInRecoil={setObjectList}
                  TreesData={TreesData}
                  colorProps={colorProps}
                />
              </View>
            )}
          </ScrollView>
        </View>
      ) : (
        <ActivityIndicator
          style={{ flex: 1 }}
          color={Colors.boldGreenGround}
          size="small"
        />
      )}
    </View>
  );
};
export default ProgramsDetail;
