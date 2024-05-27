import React from "react";

import { useLazyQuery, useMutation } from "@apollo/client";
import { NavigationProp } from "@react-navigation/native";
import moment from "moment";
import { StyleSheet, Text, View } from "react-native";
import { useRecoilValue } from "recoil";
import { P, match } from "ts-pattern";

import {
  ActionDetailsQuery,
  CreateUserActionMutation,
  CreateUserActionMutationVariables,
  GetUserProgressImageQuery,
} from "graphql/__generated__/apiClient2/graphql";
import { All_Track_Action, CREATE_USER_ACTION } from "modules2/Actions";
import { GET_PROGRESS_IMAGE, GET_USER_PROGRESS_DETAIL } from "modules2/Avatar";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { TrackActionItem } from "./TrackActionItem";
import { LanguageTranslation } from "utils/LanguageData";

export function TrackActionSection({
  sectionTitle,
  items = [],
  navigation,
}: {
  sectionTitle: string;
  items: ActionDetailsQuery["getActionDetails"];
  navigation: Omit<NavigationProp<RootStackParamList>, "getState">;
}) {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createUserAction] = useMutation<
    CreateUserActionMutation,
    CreateUserActionMutationVariables
  >(CREATE_USER_ACTION);
  const language = useRecoilValue(LanguageData);

  const [getUserProgressImage] = useLazyQuery<GetUserProgressImageQuery>(
    GET_PROGRESS_IMAGE,
    {
      fetchPolicy: "no-cache",
    }
  );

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
      refetchQueries: [All_Track_Action, GET_USER_PROGRESS_DETAIL],
      client: apiClient2,
    });

    const { data } = await getUserProgressImage({
      client: apiClient2,
    });
    const imageUrl = data?.getUserProgressDetail?.progressImage?.url ?? null;

    navigation.navigate("NiceWorkModal", {
      heading: "Nice work!",
      count: item.rewardAmount ?? 0,
      prizeCardTitle:
        LanguageTranslation("PRIZE_BOX_HEADER", language) ??
        "This Week's PRIZE",
      prizeCardDescription: LanguageTranslation(
        "PRIZE_BOX_DESCRIPTION",
        language
      ),
      buttonText: "Continue",
      imageUrl,
    });
  };

  const handleAction = React.useCallback(
    (item: ActionDetailsQuery["getActionDetails"][number]) => {
      return match(item)
        .with(
          {
            dataTags: ["transit-action"],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () => {
            navigation.navigate("TransitActionNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .with(
          {
            dataTags: ["transit-action"],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          async () => await handleCreateUserAction(item)
        )
        .with(
          {
            dataTags: ["plant-based-meals"],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () => {
            navigation.navigate("PlantBasedNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .with(
          {
            dataTags: ["plant-based-meals"],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          async () => await handleCreateUserAction(item)
        )
        .with(
          {
            dataTags: ["E-waste MVP"],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () => {
            navigation.navigate("EWasteActionNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .with(
          {
            dataTags: ["E-waste MVP"],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          async () => {
            navigation.navigate("EWasteActionNavigation", {
              userActionItemId: item.userActions?.[0]?.userActionItems?.[0]?.id,
              screen: "EWasteActionScreen",
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .with(
          {
            dataTags: ["compost-mvp", ...P.array(P.string)],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () => {
            navigation.navigate("CompostActionNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .with(
          {
            dataTags: ["compost-mvp", ...P.array(P.string)],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          async () => await handleCreateUserAction(item)
        )
        .with(
          {
            dataTags: ["OhmconnectMVP"],
            onBoardingCompleted: false,
            actionCompleted: false,
          },
          () => {
            navigation.navigate("OHMActionNavigation", {
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .with(
          {
            dataTags: ["OhmconnectMVP"],
            onBoardingCompleted: true,
            actionCompleted: false,
          },
          () => {
            navigation.navigate("OHMActionNavigation", {
              userActionItemId: item.userActions?.[0]?.userActionItems?.[0]?.id,
              screen: "OHMActionScreen",
              id: item.id,
              trackId: item.trackId ?? "",
            });
            return Promise.resolve();
          }
        )
        .otherwise(() => {
          console.log(item);
          return Promise.reject();
        });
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
          onPress={async () => await handleAction(item)}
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
