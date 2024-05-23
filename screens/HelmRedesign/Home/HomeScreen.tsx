import React from "react";

import { useQuery } from "@apollo/client";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { GetUserProgressDetailQuery } from "graphql/__generated__/apiClient2/graphql";
import { GET_USER_PROGRESS_DETAIL } from "modules2/Avatar";
import { apiClient2 } from "services/api";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { ScreenWrapper } from "../ScreenWrapper";
import { useBottomSheet } from "../components/BottomSheet";
import { PrizeCard } from "../components/PrizeCard";
import { PrizeCardBottomSheet } from "../components/PrizeCardBottomSheet";
import { TrackActionSheet } from "../components/TrackActionSheet";
import { AvatarLevel } from "./components/AvatarLevel";
import { AvatarPortrait } from "./components/AvatarPortrait";

export function HomeScreen() {
  const language = useRecoilValue(LanguageData);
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
    }
  );

  if (loading) {
    return (
      <ScreenWrapper>
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      </ScreenWrapper>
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
              onPress={prizeOpenSheet}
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
          />
          <AvatarLevel
            name={getUserProgressDetail?.displayName ?? "Cabby"}
            streak={getUserProgressDetail?.streakCount ?? 0}
            progress={(getUserProgressDetail?.progressPercentage ?? 0) / 100}
            socialProof={{
              detail: getUserProgressDetail?.socialProof?.detail ?? "",
              profilePictureUrl:
                getUserProgressDetail?.socialProof?.profilePicture?.url ?? null,
              userName: getUserProgressDetail?.socialProof?.userName ?? "",
            }}
            trackOnPress={trackOpenSheet}
            buttonText={LanguageTranslation("HOME_TAKE_ACTION_CTA", language)}
          />
        </View>
      </View>
      <PrizeCardBottomSheet
        index={prizeBottomSheetIndex}
        bottomSheetRef={prizeBottomSheetRef}
        headingText={
          LanguageTranslation("REWARDS_PRIZE_HEADER", language) ??
          "This Week's PRIZE"
        }
        description={LanguageTranslation("REWARDS_PRIZE_DESCRIPTION", language)}
        listHeading="How It Works"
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
  upperSection: {},
  lowerSection: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    flex: 1,
    justifyContent: "space-between",
  },
});
