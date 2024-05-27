import React, { useEffect } from "react";

import { useQuery } from "@apollo/client";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useRecoilState, useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { GetUserProgressDetailQuery } from "graphql/__generated__/apiClient2/graphql";
import { GET_USER_PROGRESS_DETAIL } from "modules2/Avatar";
import { apiClient2 } from "services/api";
import { AvatarData, LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { useBottomSheet } from "../components/BottomSheet";
import { PrizeCard } from "../components/PrizeCard";
import { PrizeCardBottomSheet } from "../components/PrizeCardBottomSheet";
import { TrackActionSheet } from "../components/TrackActionSheet";
import { AvatarLevel } from "./components/AvatarLevel";
import { AvatarPortrait } from "./components/AvatarPortrait";
import { storageService } from "services/storage";
import { useNotifications } from "context/NotificationsProvider";
import { useDelayedMountHook } from "utils/hooks";

export function HomeScreen() {
  const language = useRecoilValue(LanguageData);
  const [, setAvatar] = useRecoilState(AvatarData);
  const { initCustomerIO, checkPushPermission } = useNotifications();

  const {
    ref: trackSheetRef,
    sheetIndex: trackSheetIndex,
    openSheet: trackOpenSheet,
  } = useBottomSheet();
  const {
    ref: prizeBottomSheetRef,
    sheetIndex: prizeBottomSheetIndex,
    openSheet: prizeOpenSheet,
  } = useBottomSheet();

  const { data, loading } = useQuery<GetUserProgressDetailQuery>(
    GET_USER_PROGRESS_DETAIL,
    {
      client: apiClient2,
      fetchPolicy: "no-cache",
      onCompleted: (data) => {
        setAvatar({
          url: data.getUserProgressDetail?.progressImage?.url ?? null,
        });
      },
    }
  );

  useEffect(() => {
    initCustomerIO();
  }, []);

  // we need to delay requesting push permission a bit
  // otherwise it will freeze the screen transition
  useDelayedMountHook(() => {
    handleNotificationPermissions();
  });

  const handleNotificationPermissions = async () => {
    const userInfo = await storageService.getUserInfo();
    if (userInfo === "defaultUser" && userInfo) {
      return;
    } else {
      await checkPushPermission();
    }
  };

  if (loading) {
    return (
      <ActivityIndicator
        color={Colors.boldGreenGround}
        size="small"
        style={{ flex: 1 }}
      />
    );
  }

  const { getUserProgressDetail } = data ?? {};

  return (
    <>
      <View style={styles.container}>
        <View style={styles.upperSection}>
          <View style={styles.prizeContainer}>
            <PrizeCard
              title={
                LanguageTranslation("PRIZE_BOX_HEADER", language) ??
                "This Week's PRIZE"
              }
              description={LanguageTranslation(
                "PRIZE_BOX_DESCRIPTION",
                language
              )}
              ticketText={
                LanguageTranslation("PRIZE_BOX_TICKET_COUNT", language) ??
                "My Tickets"
              }
              onPress={() =>
                prizeOpenSheet("home_tab_contest_details_clicked", false)
              }
              count={
                data?.getUserProgressDetail?.sproutCount?.toString() ?? "0"
              }
            />
          </View>
          <Text style={styles.header}>
            {LanguageTranslation("HOME_HEADER_AVATAR_1", language) ??
              "Hello there."}
          </Text>
        </View>
        <View style={styles.lowerSection}>
          <AvatarPortrait
            src={data?.getUserProgressDetail?.progressImage?.url}
            style={{
              top: "-35%",
            }}
          />
          <View style={styles.levelContainer}>
            <AvatarLevel
              name={getUserProgressDetail?.displayName ?? "Cabby"}
              streak={getUserProgressDetail?.streakCount ?? 0}
              progress={(getUserProgressDetail?.progressPercentage ?? 0) / 100}
              socialProof={{
                detail: getUserProgressDetail?.socialProof?.detail ?? "",
                profilePictureUrl:
                  getUserProgressDetail?.socialProof?.profilePicture?.url ??
                  null,
                userName: getUserProgressDetail?.socialProof?.userName ?? "",
              }}
              trackOnPress={() => trackOpenSheet("home_track_action", true)}
              buttonText={LanguageTranslation("HOME_TAKE_ACTION_CTA", language)}
            />
          </View>
        </View>
      </View>
      <PrizeCardBottomSheet
        index={prizeBottomSheetIndex}
        bottomSheetRef={prizeBottomSheetRef}
        headingText={
          LanguageTranslation("PRIZE_BOX_HEADER", language) ??
          "This Week's PRIZE"
        }
        description={LanguageTranslation("PRIZE_BOX_DESCRIPTION", language)}
        listHeading={LanguageTranslation("REWARDS_SUBHEADER", language)}
        listItems={[
          LanguageTranslation("REWARDS_BODY_1", language),
          LanguageTranslation("REWARDS_BODY_2", language),
          LanguageTranslation("REWARDS_BODY_3", language),
          LanguageTranslation("REWARDS_BODY_4", language),
        ]}
      />
      <TrackActionSheet
        index={trackSheetIndex}
        bottomSheetRef={trackSheetRef}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    width: "100%",
  },
  header: {
    fontSize: 67,
    color: Colors.newGreenColor,
    fontFamily: "Gilroy-Heavy",
    lineHeight: 71,
    fontWeight: "900",
    paddingVertical: 12,
  },
  prizeContainer: {},
  upperSection: {
    paddingHorizontal: 20,
  },
  levelContainer: {
    paddingHorizontal: 20,
  },
  lowerSection: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    flex: 1,
    justifyContent: "space-between",
  },
});
