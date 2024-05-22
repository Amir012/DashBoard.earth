import React from "react";

import GorhamBottomSheet from "@gorhom/bottom-sheet";
import { StyleProp, ViewStyle } from "react-native";
import { SharedValue } from "react-native-reanimated";

import { ActionDetail } from "graphql/__generated__/apiClient2/graphql";

export type TrackSection = {
  sectionTitle: string;
  items: ActionDetail[];
};

export type BottomSheetProps = {
  index?: number;
  bottomSheetRef?:
    | ((instance: GorhamBottomSheet | null) => void)
    | React.RefObject<GorhamBottomSheet>
    | null;
  snapPoints?:
    | (string | number)[]
    | SharedValue<(string | number)[]>
    | Readonly<(string | number)[] | SharedValue<(string | number)[]>>;
  headingText?: string;
  description?: string;
  style?: StyleProp<ViewStyle>;
};
