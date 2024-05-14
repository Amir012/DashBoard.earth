import React from "react";

import { useQuery } from "@apollo/client";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

import { CURRENT_USER_DATA } from "modules/Auth";
import { BottomTabParamList } from "navigation/HelmRedesign/types";
import { WebView } from "../components/WebView";

type Props = BottomTabScreenProps<BottomTabParamList, "PartnersTab">;

const URL = "https://www.dashboard.earth/partners-2";

export function PartnersScreen({ navigation }: Props) {
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  return (
    <WebView
      url={URL}
      setOptions={navigation.setOptions}
      share={{
        title: `Join ${userData?.getCurrentUser?.displayName} on Dashboard. Earth!`,
        message:
          "I'm using Dashboard. Earth to earn rewards for composting. Together, our impact adds up! Will you join me?",
      }}
    />
  );
}
