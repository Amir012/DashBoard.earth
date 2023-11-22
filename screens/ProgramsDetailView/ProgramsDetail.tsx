import {
  FlatList,
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import { styles } from "./styles";
import * as React from "react";
import { useQuery, useMutation, useLazyQuery } from "@apollo/client";
import Colors from "../../constants/Colors";
import BackWhite from "assets/svg/BackWhite.svg";
import { ActivityIndicator } from "react-native-paper";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import global from "services/global";
import {
  actionDetailOpen,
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
import { useRecoilState, useSetRecoilState } from "recoil";
import {
  ADD_USER_TO_PROGRAM,
  IS_CURRENT_USER_GROUP_LEADER,
  GET_PROGRAM_IMPACTS_LIST,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_USER_MEMBERSHIP,
  GET_PROGRAM_LOCALE_LEADER,
  GET_USER_PROGRAM_TRACKS,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_MEMBERS,
  GET_SOCIAL_ACTION_AND_IMPACT,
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
  getIsLeader,
  getLocaleLeaderData,
  getResidentLocaleLeaderData,
  getTrackList,
} from "./components/subComponents/DetailRefactoring";
import LocaleLeaderCard from "./components/LocaleLeaderCard";
import ProgramDetailActionCard from "./components/ProgramDetailActionCard";
import ObjectCard from "./components/ObjectCard";
import { USER_INPUT_OBJECT_IMPACTS } from "modules/Objects";
import SocialCard from "./components/SocialCard";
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
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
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
  const [localeLeaderArray, setLocaleLeaderArray] = React.useState([]);
  const [isLeader, setIsLeader] = React.useState(false);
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
  const [ObjectsData, setObjectsData] = React.useState<any>();
  const setJoinNewPath = useSetRecoilState(JoinNewPath);
  const impactTitle = LanguageTranslation("IMPACTS", language);
  const impactDescription = LanguageTranslation(
    "PATH_IMPACT_DESCRIPTION",
    language
  );

  useSetLocation();

  React.useEffect(() => {
    if (route?.params?.previousScreen === "ProgramCongrats") {
      setJoinNewPath(true);
    }
  }, [route]);

  const { data, loading, error } = useQuery(GET_PROGRAM_TRACK_ACTIONS, {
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

  const [objectImpact, { data: ObjectImpactData }] = useLazyQuery(
    USER_INPUT_OBJECT_IMPACTS,
    {
      fetchPolicy: "network-only",
    }
  );

  const [
    socialAction,
    { data: socialActionData, loading: socialActionLoading },
  ] = useLazyQuery(GET_SOCIAL_ACTION_AND_IMPACT, {
    fetchPolicy: "network-only",
  });

  useFocusEffect(
    React.useCallback(() => {
      global.meTabClicked = true;
      setActionDetailOpen(false);
      objectImpact({
        variables: { userId: loggedInUserId },
      });
    }, [])
  );

  const [getObjectCareAction, { data: TreesData, loading: TreesLoading }] =
    useLazyQuery(GET_PROGRAM_OBJECT_CARE_ACTIONS, {
      fetchPolicy: "network-only",
    });
  const [trackName, { data: trackNameData }] = useLazyQuery(GET_TRACK_NAME, {
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    global.previous_screen = "path_detail";
    socialAction({
      variables: { trackId },
    });
  }, []);

  React.useEffect(()=>{
    if(loading){
      setLoadingData(true);
    }
  },[loading])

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
          navigation.navigate("ActionScreen", {
            trackTitle: TrackactionIdData?.track?.name,
            id: ParamsList?.actionId,
            trackId: TrackactionIdData?.trackId,
            dataTags: trackNameData?.track?.dataTags,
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

  const { data: localeLeaderData, loading: localeLeaderLoading } = useQuery(
    GET_PROGRAM_LOCALE_LEADER,
    {
      variables: { userId: loggedInUserId, location: userLocation, trackId },
      fetchPolicy: "network-only",
    }
  );

  const {
    data: currentuserlocalLeaderData,
    loading: currentuserlocalLeaderLoading,
    error: currentuserlocalLeaderError,
  } = useQuery(IS_CURRENT_USER_GROUP_LEADER, {
    variables: { trackId, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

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

  React.useEffect(() => {
    if (!currentuserlocalLeaderLoading && currentuserlocalLeaderData) {
      setIsLeader(getIsLeader(currentuserlocalLeaderData));
    }
  }, [
    currentuserlocalLeaderData,
    currentuserlocalLeaderLoading,
    currentuserlocalLeaderError,
  ]);

  useFocusEffect(
    React.useCallback(() => {
      setObjectList(null);
      setTimeout(() => {
        recuringCareAction();
      }, 600);
    }, [setGoodToKnowList])
  );

  React.useEffect(() => {
    if (
      TreesData?.track?.objects?.nodes?.length > 0 &&
      objectTypeData?.length > 0
    ) {
      const ObjectData: any = [];
      objectTypeData?.map((item: any) => {
        const result = TreesData?.track?.objects?.nodes.filter(
          (val: any) => val?.type?.name === item?.name
        );
        if (result.length > 0) {
          ObjectData.push({
            nodes: [...result],
            id: item?.id,
            objectType: item?.name,
          });
        }
      });
      setObjectsData(ObjectData);
    }
  }, [TreesData]);

  React.useEffect(() => {
    if (!localeLeaderLoading && localeLeaderData) {
      let data: any = getLocaleLeaderData(
        localeLeaderData,
        "data",
        loggedInUserId
      );
      if (data?.localeLeaderArray?.length <= 0) {
        data = getResidentLocaleLeaderData(
          localeLeaderData,
          "data",
          loggedInUserId
        );
      }
      setLocaleLeaderArray(data?.localeLeaderArray);
    }
  }, [localeLeaderData, localeLeaderLoading, data]);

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
          global.afterAuth = true;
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
        global.meTabClicked = true;
        navigation.navigate("Partners", {
          screen: "IndividualPartner",
          params: {
            orgId: partnerData || partnerData?.id,
          },
        });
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
        navigation.navigate(global.navigation_tap);
      }
    }
  };

  const windowWidth = Dimensions.get("window").width;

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
      {!loadingData ? (
        <>
          <View
            style={[
              styles.StatusBar,
              { backgroundColor: colorProps ? colorProps : Colors.boldBlue },
            ]}
          >
            <StatusBar />
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            alwaysBounceVertical={false}
            bounces={false}
          >
            {windowWidth <= 390 ? (
              <>
                {trackDetail?.localeStrings?.name?.length >= 21 ? (
                  <Image
                    source={require("../../assets/images/previewBackground.png")}
                    style={[
                      { tintColor: colorProps ? colorProps : Colors.boldBlue },
                      styles.imgOne,
                    ]}
                  />
                ) : (
                  <Image
                    source={require("../../assets/images/previewBackground.png")}
                    style={[
                      { tintColor: colorProps ? colorProps : Colors.boldBlue },
                      styles.img,
                    ]}
                  />
                )}
              </>
            ) : (
              <>
                {trackDetail?.localeStrings?.name?.length >= 21 ? (
                  <Image
                    source={require("../../assets/images/previewBackground.png")}
                    style={[
                      { tintColor: colorProps ? colorProps : Colors.boldBlue },
                      styles.imgOne,
                    ]}
                  />
                ) : (
                  <Image
                    source={require("../../assets/images/previewBackground.png")}
                    style={[
                      { tintColor: colorProps ? colorProps : Colors.boldBlue },
                      styles.img,
                    ]}
                  />
                )}
              </>
            )}
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <BackWhite width={18} color={Colors.touchResponsiveItems} />
            </TouchableOpacity>
            {getPartnerUser(data?.track, "TrackPatners")?.length > 1 ? (
              <View style={styles.positionView}>
                <Text
                  style={[styles.titleText, Typography.OnboardingType]}
                  numberOfLines={2}
                >
                  {trackDetail?.localeStrings?.name}
                </Text>
                <Text style={[styles.descriptionText, Typography.Label]}>
                  {LanguageTranslation("PATH_IN_PARTNERSHIP", language)}
                </Text>
              </View>
            ) : (
              <View style={styles.positionView}>
                <Text
                  style={[styles.titleText, Typography.OnboardingType]}
                  numberOfLines={2}
                >
                  {trackDetail?.localeStrings?.name}
                </Text>
                <Text style={[styles.descriptionText, Typography.Label]}>
                  {`${LanguageTranslation("WITH", language)} ${displayOwner}`}
                </Text>
              </View>
            )}
            <View>
              {data?.track?.partnerTrue?.nodes?.length > 0 ? (
                <View
                  style={{
                    marginTop:
                      trackDetail?.localeStrings?.name?.length >= 21
                        ? -20
                        : -10,
                  }}
                >
                  <TrackPatners
                    labelStyle={[
                      { color: Colors.boldBlue, textTransform: "capitalize" },
                      Typography.memberText,
                    ]}
                    containerStyle={{ marginRight: 23, backgroundColor: "red" }}
                    imageStyle={{ marginRight: 23 }}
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
            </View>
            <View
              style={{
                marginTop: data?.track?.partnerTrue?.nodes?.length > 0 ? 8 : 32,
              }}
            >
              {TrackMemberData?.track?.userTracks?.totalCount > 0 ? (
                <View
                  style={{
                    marginHorizontal: 26,
                    alignItems: "flex-start",
                  }}
                >
                  <WhoCompleted
                    labelStyle={[
                      { color: Colors.boldBlue, textTransform: "capitalize" },
                      Typography.memberText,
                    ]}
                    completors={getPartnerUser(TrackMemberData, "WhoCompleted")}
                    members
                    totalCount={
                      TrackMemberData?.track?.userTracks?.totalCount ??
                      "undefined"
                    }
                  />
                </View>
              ) : null}
            </View>
            <View style={{ marginTop: 20 }}>
              {impactDataArray?.length > 0 ? (
                <>
                  <Text style={[styles.heading, Typography.HeadingSmall]}>
                    {impactTitle ? impactTitle : "Estimated impacts"}
                  </Text>
                  <Text style={[styles.subHeading, Typography.Label]}>
                    {impactDescription
                      ? impactDescription
                      : LanguageTranslation("IMPACT_FROM_ACTIONS", language)}
                  </Text>
                  <View style={{ marginRight: 26, marginLeft: 13 }}>
                    <FlatList
                      horizontal={true}
                      bounces={false}
                      scrollEnabled={false}
                      showsHorizontalScrollIndicator={false}
                      data={impactDataArray}
                      renderItem={({ item }: any) => (
                        <View style={styles.infoView}>
                          <Text
                            style={[
                              styles.infoNumbers,
                              Typography.ImpactNumeric,
                            ]}
                          >
                            {countValue(item)}
                          </Text>
                          <Text
                            style={[styles.infoDetail, Typography.Label]}
                            numberOfLines={3}
                          >
                            {item?.localeStrings?.description}
                          </Text>
                        </View>
                      )}
                      keyExtractor={(item: any) => item?.id}
                    />
                  </View>
                </>
              ) : (
                <Text style={[styles.subHeadingOne, Typography.Label]}>
                  {trackDetail?.localeStrings?.discoveryDescription}
                </Text>
              )}
            </View>

            {completeActionsData?.length > 0 && (
              <View
                style={{
                  backgroundColor: Colors.waterGreen,
                  marginTop: impactDataArray?.length > 0 ? 21 : 42,
                }}
              >
                <Text style={[styles.projectTitle, Typography.HeadingSmall]}>
                  {LanguageTranslation("TAKE_ACTION", language)}
                </Text>
                <Text style={[styles.projectDes, Typography.Bodyregular]}>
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
            {socialActionData?.userActions?.nodes?.length > 0 && (
              <SocialCard
                data={socialActionData}
                trackName={trackDetail?.localeStrings?.name}
                navigation={navigation}
              />
            )}
            {ObjectsData?.length > 0 && (
              <View style={{ marginHorizontal: 26 }}>
                <ObjectCard
                  data={ObjectsData}
                  ObjectImpact={ObjectImpactData}
                />
              </View>
            )}
            <LocaleLeaderCard
              trackName={trackDetail?.localeStrings?.name}
              navigation={navigation}
              localeLeaderArray={localeLeaderArray}
              trackDetail={trackDetail}
              isLeader={isLeader}
              data={data}
              groupName={
                data?.track?.groupsByTrackGroupTrackIdAndGroupId?.nodes[0]?.name
              }
            />
          </ScrollView>
        </>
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
