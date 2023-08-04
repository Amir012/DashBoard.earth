import {
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import React, { useEffect, useState } from "react";
import Colors from "constants/Colors";
import BackWhite from "../../assets/svg/BackWhite.svg";
import Typography from "constants/Typography";
import Modal from "react-native-modal";
import { styles } from "./styles";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import TrackPatners from "../../components/TrackPatners";
import WhoCompleted from "components/WhoCompleted";
import { LanguageTranslation } from "utils/LanguageData";
import {
  afterAuthDataState,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserId,
  PartnerData,
  UserSavedLocationWithBound,
} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { useQuery } from "@apollo/client";
import {
  GET_GROUPS,
  GET_PARTNER_TRACK_DATA,
  GET_USER_JOINED_TRACKS,
} from "modules/Program";
import TitleText from "components/TitleText";
import global from "services/global";
import { useFocusEffect } from "@react-navigation/native";
interface Props {
  navigation: any;
  route: any;
  programList: any;
}

const IndividualPartner: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const authData = useRecoilValue(afterAuthDataState);
  const { Segment } = useSegment();
  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const setAuthData = useSetRecoilState(afterAuthDataState);
  const [trackExist, setTrackExist] = useState(false);
  const deepLink = route?.params?.deepLink;
  const [loadingTrack, setLoadingTrack] = useState(true);
  const [trackListUnique, setTrackListUnique] = useState(null);
  const setPartnerData = useSetRecoilState(PartnerData);
  useEffect(() => {
    if (route?.params?.orgId) {
      setPartnerData(route?.params?.orgId);
    }
  }, [route]);
  const {
    data: trackData,
    loading: trackLoading,
    error,
  } = useQuery(GET_PARTNER_TRACK_DATA, {
    variables: {
      userId: loggedInUserId,
      orgId: route?.params?.orgId,
      location: {
        type: "Point",
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
          ?.location?.geojson?.coordinates || [0, 0],
      },
    },
    fetchPolicy: "no-cache",
  });

  const { data: userJoinedData, loading: userJoinedLoading } = useQuery(
    GET_USER_JOINED_TRACKS,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  useEffect(() => {
    if (trackListUnique?.length >= 0 && deepLink) {
      let exist = trackListUnique?.find(
        (item: any) => item?.id === deepLink?.trackId
      );
      if (exist) {
        navigation.navigate("PathPreview", {
          previousScreen: true,
          trackId: exist?.id,
          GroupsData,
        });
      } else {
        SetBranchDeepLink(true);
        if (deepLink?.trackId) {
          setTrackExist(true);
        }
      }
    }
  }, [trackListUnique, deepLink]);

  const navigateDetailPage = (item: any) => {
    const trackIds = [
      ...new Set(
        userJoinedData?.userTracks?.nodes?.map((item: any) => item?.trackId)
      ),
    ];
    let data = trackIds?.find((trackID) => trackID === item?.id);
    if (data) {
      global.partnerTabclicked = true;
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
      navigation.navigate("PathPreview", {
        org_Id: route?.params?.orgId,
        trackId: item?.id,
        previousScreen: true,
        GroupsData,
      });
    }
  };

  useEffect(() => {
    let array: any = [];
    if (trackData && userJoinedData) {
      trackData?.organizationProfile?.organization?.tracks?.nodes?.filter(
        (item: any) => {
          let existTrack = array?.find((value: any) => value?.id === item?.id);
          if (!existTrack) {
            if (item?.bounds === undefined || item?.bounds === null) {
              array.push(item);
            }
          }
        }
      );
      console.log("array", array[0]?.photo);

      array.sort(function (a: any, b: any) {
        return a?.feedOrder - b?.feedOrder;
      });
      setTrackListUnique([...array]);

      setLoadingTrack(false);
    }
  }, [trackData, userJoinedData]);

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

  useEffect(() => {
    if (trackData) {
      if(loggedInUserId){
        analytics.track("partner_page_viewed", {
          organization: trackData?.organizationProfile?.name,
        });
        Segment?.cio?.track(loggedInUserId, {
          name: "partner_page_viewed",
          data: {
            organization: trackData?.organizationProfile?.name,
          },
        });
      }
    }
  }, [trackData]);

  const { data: GroupsData } = useQuery(GET_GROUPS, {
    variables: {
      location: {
        type: "Point",
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
          ?.location?.geojson?.coordinates || [0, 0],
      },
    },
    fetchPolicy: "no-cache",
  });

  const getOrgName = (orgName: any) => {
    let combinedText = "";
    if(orgName){
      const array = orgName?.split(" ");
      combinedText = array[0]?.charAt(0)?.toUpperCase();
      if (array[1]) {
        combinedText = combinedText + array[1]?.charAt(0)?.toUpperCase();
      }
    }
    return combinedText;
  };

  useFocusEffect(
    React.useCallback(() => {
      if (authData && authData?.orgId && trackListUnique) {
        trackListUnique?.map((item: any) => {
          if (item?.id === authData?.trackId) {
            navigateDetailPage(item);
            setAuthData(null);
          }
        });
      }
    }, [trackListUnique, authData])
  );

  const HeaderList = () => {
    return (
      <View style={styles.headercontainer}>
        <ImageBackground
          resizeMode={"stretch"}
          style={styles.BackgroundImage}
          imageStyle={{ tintColor: Colors.newGroundGreen }}
          source={require("../../assets/images/Backgroudn_holding_shape.png")}
        >
          <View style={{ marginTop: 30 }}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                if (!route?.params?.hasOwnProperty("path")) {
                  navigation.navigate("Partners", {
                    screen: "LocalPartners",
                  });
                } else {
                  navigation.goBack();
                }
              }}
            >
              <BackWhite color={Colors.touchResponsiveItems} />
            </TouchableOpacity>
            <Text numberOfLines={2} style={styles.headerTitle}>
              {trackData?.organizationProfile?.localeStrings?.name}
            </Text>
          </View>
        </ImageBackground>
        <View style={styles.avtarImage}>
          {trackData?.organizationProfile?.organization?.profilePicture?.url ? (
            <ProgressImage
              renderIndicator={() => (
                <ActivityIndicator color={Colors.black} size="small" />
              )}
              borderRadius={100}
              style={styles.animatedImage}
              source={{
                uri: trackData?.organizationProfile?.organization
                  ?.profilePicture?.url,
              }}
            />
          ) : (
            <View style={styles.titleView}>
              <TitleText style={styles.nameTitle}>
                {getOrgName(
                  trackData?.organizationProfile?.localeStrings?.name
                )}
              </TitleText>
            </View>
          )}
        </View>
        <View style={styles.individualDescription}>
          <Text style={styles.individualTextTitle}>
            {trackData?.organizationProfile?.localeStrings?.description}
          </Text>
        </View>
      </View>
    );
  };

  const ListEmpty = () => {
    return (
      <View style={styles.emptylist_Container}>
        <Text style={styles.emptylist_Heading}>
          There are currently no available paths for this organization, based on
          your location settings.
        </Text>
        <TouchableOpacity>
          <Text style={styles.emptylist_Underline}>
            Explore more paths available in your location for other
            organizations
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.conntainer}>
      <View
        style={{ paddingTop: 35, backgroundColor: Colors.newGroundGreen }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {loadingTrack && trackLoading ? (
          <ActivityIndicator
            style={[{ height: "100%" }]}
            color={Colors.newGroundGreen}
            size="small"
          />
        ) : (
          <FlatList
            data={trackListUnique || []}
            bounces={false}
            ListHeaderComponent={HeaderList}
            ListEmptyComponent={ListEmpty}
            contentContainerStyle={{ paddingBottom: 24 }}
            keyExtractor={(item: { id: string }) => item?.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                onPress={() => navigateDetailPage(item)}
                style={styles.morePathMainContainer}
              >
                <View style={styles.morePathSubContainer}>
                  <View>
                    <ProgressImage
                      renderIndicator={() => (
                        <ActivityIndicator color={Colors.boldGreenGround} />
                      )}
                      style={styles.morePathImage}
                      source={{ uri: item?.photo?.url }}
                      borderTopLeftRadius={10}
                      borderTopRightRadius={10}
                    />
                  </View>
                  <View style={{ flexDirection: "row" }}>
                    <View style={{ width: "70%" }}>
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
                        totalCount={item?.userTracks?.totalCount ?? 0}
                      />
                    </View>
                    <WhoCompleted
                      labelStyle={[
                        {
                          color: Colors.accentCoral,
                          textTransform: "capitalize",
                        },
                        Typography.memberText,
                      ]}
                      completors={getPartnerUser(item, "WhoCompleted")}
                      members
                      totalCount={item?.userTracks?.totalCount ?? 0}
                    />
                  </View>

                  <Text numberOfLines={2} style={styles.morePathTitle}>
                    {item?.name}
                  </Text>
                  <Text style={styles.morePathDescription} numberOfLines={3}>
                    {item?.localeStrings?.description}
                  </Text>
                </View>
                <Button
                  onPress={() => navigateDetailPage(item)}
                  style={styles.morePathBtn}
                  label={LanguageTranslation("Learn_more", language)}
                />
              </TouchableOpacity>
            )}
          />
        )}
      </ScrollView>
      <Modal isVisible={trackExist}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {
              "We’re sorry, this path is not available in your area. Please choose another path where you live."
            }
          </Text>
          <Button
            label="browse paths"
            style={styles.modalBtn}
            onPress={() => setTrackExist(false)}
          />
        </View>
      </Modal>
    </View>
  );
};

export default IndividualPartner;
