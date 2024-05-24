import React from "react";

import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { useSetRecoilState } from "recoil";

import {
  CREATE_MEMBERSHIP_MUTATION,
  GET_LANGUAGE_VARIABLES,
  GET_ORGANISATION_ACTIONS,
  GET_ORGANIZATION,
} from "modules/Actions";
import { GET_EMAIL, GET_USER_LOCATION } from "modules/Auth";
import { GET_PROGRAM_TRACK_ACTIONS } from "modules/Program";
import { analytics } from "services/analytics";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  SelectedLanguageString,
} from "services/state";
import { storageService } from "services/storage";
import Branch from "utils/Branch";
import {
  CreateMembershipMutationMutation,
  CreateMembershipMutationMutationVariables,
} from "graphql/__generated__/apiClient1/graphql";

export function useInitialData() {
  const [loading, setLoading] = React.useState(true);
  const [isLoggedIn, setLoggedIn] = React.useState<string | null>(null);

  const selectedLanguageString = useSetRecoilState(SelectedLanguageString);
  const setUserId = useSetRecoilState(LoggedInUserId);
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setLanguageData = useSetRecoilState(LanguageData);

  const [createMembership] = useMutation<
    CreateMembershipMutationMutation,
    CreateMembershipMutationMutationVariables
  >(CREATE_MEMBERSHIP_MUTATION);

  useQuery(GET_EMAIL, {
    fetchPolicy: "network-only",
    onCompleted: (data) => {
      setUserEmail(
        data?.getCurrentUser?.userSetting?.user?.emailsByOwnerId?.nodes[0]
          ?.email
      );
    },
  });

  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

  const isLoading = loading || locationLoading || languageLoading;

  const loadData = async () => {
    const { token, userId, selectedLanguage } = await Promise.allSettled([
      storageService.getToken(),
      storageService.getUserId(),
      storageService.getLanguage(),
    ]).then((res) => {
      return {
        token: res[0].status === "fulfilled" ? res[0].value : null,
        userId: res[1].status === "fulfilled" ? res[1].value : null,
        selectedLanguage: res[2].status === "fulfilled" ? res[2].value : null,
      };
    });

    setLoggedIn(token);
    setUserId(userId || undefined);

    await getUserLocation({ variables: { userId } });

    if (selectedLanguage) {
      selectedLanguageString(selectedLanguage);
      userLanguage({
        variables: { langCode: selectedLanguage },
      }).then(({ data }) => {
        setLanguageData(data);
      });
    } else {
      selectedLanguageString("en-us");
      userLanguage({
        variables: { langCode: "en-us" },
      }).then(({ data }) => {
        setLanguageData(data);
      });
    }

    const ParamsList = await Branch.getLatestReferringParams();

    if (ParamsList?.orgId) {
      setLoading(true);

      await createMembership({
        variables: {
          actorId: userId,
          entityId: ParamsList?.orgId,
        },
        refetchQueries: [
          GET_ORGANIZATION,
          GET_PROGRAM_TRACK_ACTIONS,
          GET_ORGANISATION_ACTIONS,
        ],
      }).then((res) => {
        if (res?.data?.createMembership?.membership?.entity?.displayName) {
          analytics
            .getPeople()
            .union("org_memberships", [
              res?.data?.createMembership?.membership?.entity?.displayName,
            ]);
        }
      });
    }

    setLoading(false);
  };

  React.useEffect(() => {
    loadData();
  }, []);

  return { loading: isLoading, isLoggedIn, locationData, languageData };
}
