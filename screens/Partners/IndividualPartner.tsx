import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import React, { useEffect, useState } from "react";
import Colors from "constants/Colors";
import BackWhite from "../../assets/svg/New_Back_button.svg";
import Modal from "react-native-modal";
import { styles } from "./styles";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";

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
import Morepathdummy from "screens/Action/Morepathdummy";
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
      navigation.navigate("ProgramsDetail", {
        trackId: item?.id,
        ownerId: item?.ownerId,
        trackItem: item,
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

      array.sort(function (a: any, b: any) {
        return a?.feedOrder - b?.feedOrder;
      });
      setTrackListUnique([...array]);

      setLoadingTrack(false);
    }
  }, [trackData, userJoinedData]);


  useEffect(() => {
    if (trackData) {
      if (loggedInUserId) {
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
    if (orgName) {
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
      <View>
        <View>
          {trackData?.organizationProfile?.organization?.profilePicture?.url ? (
            <ProgressImage
              renderIndicator={() => (
                <ActivityIndicator color={Colors.primaryGround900} size="small" />
              )}
              borderRadius={64}
              style={styles.animatedImage_IndividualPartner}
              source={{
                uri: trackData?.organizationProfile?.organization
                  ?.profilePicture?.url,
              }}
            />
          ) : (
            <View style={styles.Individual_partner_Icon}>
              <TitleText style={styles.nameTitle}>
                {getOrgName(
                  trackData?.organizationProfile?.localeStrings?.name
                )}
              </TitleText>
            </View>
          )}
          <Text numberOfLines={2} style={styles.headerTitle_Individual}>
            {trackData?.organizationProfile?.localeStrings?.name}
          </Text>
        </View>
        <View style={styles.avtarImage}></View>
        {trackData?.organizationProfile?.localeStrings?.description ?
         <View style={styles.individualDescription}>
         <Text style={styles.individualTextTitle} numberOfLines={3}>
           {trackData?.organizationProfile?.localeStrings?.description}
         </Text>
       </View>:null}
       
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
    <SafeAreaView style={styles.individualPartnerContainer}>
       <View style={styles.header}>
         <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              if (route?.name === "PartnerDetailScreen") {
                navigation.replace("CompostRoot", {
                  screen: "Partners",
                });
              } else if (!route?.params?.hasOwnProperty("path")) {
                navigation.navigate("Partners", {
                  screen: "LocalPartners",
                });
              } else {
                navigation.goBack();
              }
            }}
          >
            <BackWhite />
          </TouchableOpacity>
          </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
       
        {loadingTrack && trackLoading ? (
          <ActivityIndicator
            style={[{ height: "100%" }]}
            color={Colors.primaryGround900}
            size="small"
          />
        ) : (
          <Morepathdummy
          allTracksLoading={loadingTrack}
          actionList={trackListUnique}
          navigation={navigation}
          header={HeaderList}
          empty={ListEmpty}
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
    </SafeAreaView>
  );
};

export default IndividualPartner;
