import React, { useEffect } from "react";
import { ScrollView, Image, View, Text, TouchableOpacity } from "react-native";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import BackBold from "assets/svg/BackBold.svg";
import Button from "components/Button";
import { analytics } from "services/analytics";
import * as Notifications from "expo-notifications";
import RegularText from "components/RegularText";
import Markdown from "react-native-markdown-renderer";
import { useSegment } from "hooks/useSegment";
import { ActivityIndicator } from "react-native-paper";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  deepLinkModal,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  ProgramJoin,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";

import {
  ADD_USER_TO_PROGRAM,
  ADD_GROUP_MEMBERSHIP,
  GET_USER_PROGRAM_TRACKS,
  GET_PROGRAM_TRACKS,
} from "modules/Program";
import { mdStyles, styles } from "./styles";

const ProgramDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const ProgrammeJoined = useRecoilValue(ProgramJoin);

  const Data = route?.params?.param;
  const GroupsData = route?.params?.GroupsData;
  const deepLinkkey = route?.params?.deepLink;
  const { Segment } = useSegment();
  const setDeepLinkModal = useSetRecoilState(deepLinkModal);
  const [alreadyEnrolled, setAlreadyEnrolled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [groupId, setGroupId] = React.useState(null);
  const [disabledMe, setDisabledMe] = React.useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const ParamsList = useRecoilValue(BranchParamsList);
  const hasBranchDeepLinkValue = useRecoilValue(hasBranchDeepLink);
  const [createUserMembershipFortrack] = useMutation(ADD_USER_TO_PROGRAM, {});

  const [createGroupMembership] = useMutation(ADD_GROUP_MEMBERSHIP, {});

  React.useEffect(() => {
    if (
      GroupsData?.groups?.nodes?.length > 0 &&
      Data?.trackGroups?.nodes?.length > 0
    ) {
      const data = Data?.trackGroups?.nodes?.find((item) =>
        GroupsData?.groups?.nodes?.find(
          (value) => item?.group?.id === value?.id
        )
      );
      setGroupId(data?.group?.id);
    }
  }, [GroupsData]);

  const { data: trackData, loading: trackLoading, error: trackError } = useQuery(GET_USER_PROGRAM_TRACKS, {
    variables: { trackId: Data?.id, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  React.useEffect(() => {
    if (trackData) {
      const alreadyEnroll = trackData?.userTracks?.nodes?.find(
        (item) => item?.userId === loggedInUserId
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

  const handleGetStarted = async () => {
    setLoading(true);
    setDisabledMe(false);
    analytics.track("onboarding - complete");
    Segment?.cio?.track(loggedInUserId, { name: "onboarding - complete" });
    if (alreadyEnrolled) {
      setLoading(false);
      navigation.navigate("Root");
    } else {
      createUserMembershipFortrack({
        variables: { trackId: Data?.id, userId: loggedInUserId, joinedAt: new Date() },
        refetchQueries: [GET_PROGRAM_TRACKS],
      })
        .then((response) => {
          if (groupId) {
            createGroupMembership({
              variables: { userId: loggedInUserId, groupId },
            });
          }
          setLoading(false);
          setDisabledMe(false);
          analytics.track("program - membership", {
            track_name: Data?.localeStrings?.name,
          });
          Segment?.cio?.track(loggedInUserId, {
            name: "program - membership", data: {
              track_name: Data?.localeStrings?.name,
            }
          });
          if (hasBranchDeepLinkValue === false && ParamsList?.trackId) {
            setDeepLinkModal(true);
            navigation.navigate("ProgramCongrats", {
              ProgramDetails: true,
              data: Data,
            });
          } else {
            setDeepLinkModal(false);
            navigation.navigate("ProgramCongrats", { data: Data });
          }
        })
        .catch((error) => {
          setLoading(false);
          setDisabledMe(false);
        });
    }
    NotificationPermision();
  };

  const NotificationPermision = async () => {
    const permission = await Notifications.requestPermissionsAsync();
    if (permission?.status === "granted") {
      analytics.people_set({ $notifcations_preferences: "yes" });
      analytics.track("notifications preferences", {
        "notifcations settings": "yes",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "notifications preferences", data: {
          "notifcations settings": "yes",
        }
      });
      // Segment?.cio?.identify(loggedInUserId, {
      //   "notifcations settings": "yes",
      //   email: loggedInUserEmail
      // });
    } else if (permission?.status === "denied") {
      analytics.people_set({ $notifcations_preferences: "no" });
      analytics.track("notifications preferences", {
        "notifcations settings": "no",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "notifications preferences", data: {
          "notifcations settings": "no",
        }
      });
      // Segment?.cio?.identify(loggedInUserId, {
      //   "notifcations settings": "no",
      //   email: loggedInUserEmail
      // });
    }
  };

  useEffect(() => {
    analytics.track("splash screen");
    Segment?.cio?.track(loggedInUserId, { name: "splash screen" });
  }, []);

  const handleBack = () => {
    navigation.pop();
  };
  return (
    <View style={styles.detailContainer}>
      <TouchableOpacity style={styles.detailHeader} onPress={handleBack}>
        {!deepLinkkey ? (
          <BackBold width={18} color={Colors.touchResponsiveItems} />
        ) : null}
      </TouchableOpacity>
      <Text style={styles.detailHeaderTitle}>{Data?.localeStrings?.name}</Text>
      <RegularText style={[styles.detailSubTitle, Typography.Label]}>
        {LanguageTranslation("WITH", language[0])} {Data?.owner?.displayName}
      </RegularText>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.detailModalContant}
      >
        <View style={[{ alignItems: "center" }, styles.detailImage]}>
          <ActivityIndicator
            style={[{ position: "absolute" }, styles.detailImage]}
            color={Colors.boldGreenGround}
            size={"small"}
          />
          <Image
            style={styles.detailImage}
            resizeMode="cover"
            source={{ uri: Data?.photo?.url }}
          />
        </View>
        <Markdown style={mdStyles}>
          {Data?.localeStrings?.richDescription ?? "undefined"}
        </Markdown>
        <View style={styles.detailButtonContainer}>
          {!loading ? (
            <Button
              style={styles.detailButton}
              disabled={disabledMe}
              labelStyle={{ color: Colors.primaryGround900 }}
              label={`CHOOSE ${Data?.localeStrings?.name}`}
              onPress={handleGetStarted}
            />
          ) : (
            <ActivityIndicator color={Colors.lightGreen} size="small" />
          )}
        </View>
      </ScrollView>
    </View>
  );
};
export default ProgramDetailsScreen;
