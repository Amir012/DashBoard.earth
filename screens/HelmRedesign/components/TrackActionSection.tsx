import React from "react";

import { useMutation } from "@apollo/client";
import { NavigationProp } from "@react-navigation/native";
import moment from "moment";
import { StyleSheet, Text, View } from "react-native";
import { useRecoilValue } from "recoil";
import { match } from "ts-pattern";

import {
  ActionDetailsQuery,
  CreateUserActionMutation,
} from "graphql/__generated__/apiClient2/graphql";
import { CREATE_USER_ACTION } from "modules2/Actions";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import { apiClient2 } from "services/api";
import { LoggedInUserId } from "services/state";
import { TrackActionItem } from "./TrackActionItem";

export function TrackActionSection({
  sectionTitle,
  items = [],
  navigation,
  refetchActions,
}: {
  sectionTitle: string;
  items: ActionDetailsQuery["getActionDetails"];
  navigation: Omit<NavigationProp<RootStackParamList>, "getState">;
  refetchActions: () => void;
}) {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createUserAction] =
    useMutation<CreateUserActionMutation>(CREATE_USER_ACTION);

  const handleCreateUserAction = async (
    item: ActionDetailsQuery["getActionDetails"][number]
  ) => {
    const dateIs = moment(new Date()).format("MM/DD/YYYY");

    await createUserAction({
      variables: {
        trackId: item?.trackId,
        userId: loggedInUserId,
        actionId: item?.id,
        actionCompleteDate: dateIs,
        complete: true,
      },
      client: apiClient2,
    });

    refetchActions();
    navigation.navigate("NiceWorkModal", {
      heading: "Nice work!",
      count: item.rewardAmount ?? 0,
      prizeCardTitle: "You earned a prize card!",
      prizeCardDescription: 'You can find it in the "Prize Cards" section.',
      buttonText: "Continue",
    });
  };

  const handleAction = React.useCallback(
    (item: ActionDetailsQuery["getActionDetails"][number]) => {
      match(item)
        .with(
          {
            dataTags: ["transit-action"],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () =>
            navigation.navigate("TransitActionNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            })
        )
        .with(
          {
            dataTags: ["transit-action"],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          async () => {
            await handleCreateUserAction(item);
          }
        )
        .with(
          {
            dataTags: ["plant-based-meals"],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () =>
            navigation.navigate("PlantBasedNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            })
        )
        .with(
          {
            dataTags: ["plant-based-meals"],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          async () => {
            await handleCreateUserAction(item);
          }
        )
        .otherwise(() =>
          console.log("TrackActionSection handleAction default")
        );
    },
    []
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{sectionTitle}</Text>
      {items.map((item) => (
        <TrackActionItem
          actionCompleted={item.actionCompleted ?? false}
          onBoardingCompleted={item.onBoardingCompleted ?? false}
          key={item.id}
          title={item.title ?? ""}
          tickets={item.rewardAmount ?? 0}
          onPress={() => handleAction(item)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  header: {
    fontFamily: "gilroy-heavy",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 20,
  },
});
