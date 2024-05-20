import React from "react";

import { Text, View, StyleSheet, ActivityIndicator } from "react-native";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { useRecoilValue } from "recoil";
import { useQuery } from "@apollo/client";

import Colors from "constants/Colors";
import { AvatarLevel } from "./components/AvatarLevel";
import { AvatarPortrait } from "./components/AvatarPortrait";
import { PrizeCard } from "../components/PrizeCard";
import { PrizeCardBottomSheet } from "../components/PrizeCardBottomSheet";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { apiClient2 } from "services/api";
import { GET_USER_PROGRESS_DETAIL } from "modules2/Avatar";
import { GetUserProgressDetailQuery } from "graphql/__generated__/apiClient2/graphql";
import { ScreenWrapper } from "../ScreenWrapper";

export function HomeScreen() {
  const [bottomSheetIndex, setBottomSheetIndex] = React.useState(-1);
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const language = useRecoilValue(LanguageData);

  const handleOpenBottomSheet = React.useCallback(() => {
    bottomSheetRef.current?.expand();
    setBottomSheetIndex(2);
  }, [bottomSheetRef.current]);

  const renderBackdrop = React.useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={1}
        appearsOnIndex={2}
      />
    ),
    []
  );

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

  console.log(getUserProgressDetail?.progressImage.url);
  return (
    <>
      <View style={styles.container}>
        <View style={styles.upperSection}>
          <View style={styles.prizeContainer}>
            <PrizeCard
              title={
                LanguageTranslation("REWARDS_PRIZE_HEADER", language) ??
                "This Week's PRIZE"
              }
              description={LanguageTranslation(
                "REWARDS_PRIZE_DESCRIPTION",
                language
              )}
              ticketText={"My Tickets"}
              onPress={() => handleOpenBottomSheet()}
              count={data?.getUserProgressDetail.sproutCount?.toString() ?? "0"}
            />
          </View>
          <Text style={styles.header}>Hello there.</Text>
        </View>
        <View style={styles.lowerSection}>
          <AvatarPortrait src={data?.getUserProgressDetail.progressImage.url} />
          <AvatarLevel
            name={getUserProgressDetail?.name ?? "Cabby"}
            streak={getUserProgressDetail?.streakCount ?? 0}
            progress={getUserProgressDetail?.progressPercentage ?? 0}
            socialProof={{
              detail: getUserProgressDetail?.socialProof?.detail ?? "",
              profilePictureUrl:
                getUserProgressDetail?.socialProof?.profilePicture?.url ?? null,
              userName: getUserProgressDetail?.socialProof?.userName ?? "",
            }}
          />
        </View>
      </View>
      <PrizeCardBottomSheet
        index={bottomSheetIndex}
        bottomSheetRef={bottomSheetRef}
        renderBackdrop={renderBackdrop}
        headingText={
          LanguageTranslation("REWARDS_PRIZE_HEADER", language) ??
          "This Week's PRIZE"
        }
        description={LanguageTranslation("REWARDS_PRIZE_DESCRIPTION", language)}
        listHeading="How It Works"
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
