import { useQuery } from "@apollo/client";
import CompostActionModal from "components/CompostActionModal";
import { GET_IMPACT_BY_TAG } from "modules/Objects/queries";
import React, { useState } from "react";
import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRecoilValue } from "recoil";
import { analyticsService } from "services/analytics";
import { LoggedInUserId } from "services/state";

const MVP_FIRST_WEEK_1_TAG = "cmvp-1-week-1";
const MVP_FIRST_WEEK_2_TAG = "cmvp-1-week-2";
const MVP_SECOND_WEEK_1_TAG = "cmvp-2-week-1";
const MVP_SECOND_WEEK_2_TAG = "cmvp-2-week-2";
const MVP_THIRD_WEEK_1_TAG = "cmvp-3-week-1";
const MVP_THIRD_WEEK_2_TAG = "cmvp-3-week-2";
const MVP_FOURTH_WEEK_1_TAG = "cmvp-4-week-1";
const MVP_FOURTH_WEEK_2_TAG = "cmvp-4-week-2";
const MVP_FIFTH_WEEK_1_TAG = "cmvp-5-week-1";
const MVP_FIFTH_WEEK_2_TAG = "cmvp-5-week-2";
const MVP_SIXTH_WEEK_1_TAG = "cmvp-6-week-1";
const MVP_SIXTH_WEEK_2_TAG = "cmvp-6-week-2";
const MVP_SEVENTH_WEEK_1_TAG = "cmvp-7-week-1";
const MVP_SEVENTH_WEEK_2_TAG = "cmvp-7-week-2";
const MVP_EIGHTH_WEEK_1_TAG = "cmvp-8-week-1";
const MVP_EIGHTH_WEEK_2_TAG = "cmvp-8-week-2";
const MVP_NINTH_WEEK_1_TAG = "cmvp-9-week-1";
const MVP_NINTH_WEEK_2_TAG = "cmvp-9-week-2";
const MVP_TENTH_WEEK_1_TAG = "cmvp-10-week-1";
const MVP_TENTH_WEEK_2_TAG = "cmvp-10-week-2";
const MVP_ELEVENTH_WEEK_1_TAG = "cmvp-11-week-1";
const MVP_ELEVENTH_WEEK_2_TAG = "cmvp-11-week-2";
const MVP_TWELFTH_WEEK_1_TAG = "cmvp-12-week-1";
const MVP_TWELFTH_WEEK_2_TAG = "cmvp-12-week-2";

type NumberToStringArrayMap = {
  [key: number]: string[];
};

const MVP_TAGS_MAPPING: NumberToStringArrayMap = {
  1: [MVP_FIRST_WEEK_1_TAG, MVP_FIRST_WEEK_2_TAG],
  2: [MVP_SECOND_WEEK_1_TAG, MVP_SECOND_WEEK_2_TAG],
  3: [MVP_THIRD_WEEK_1_TAG, MVP_THIRD_WEEK_2_TAG],
  4: [MVP_FOURTH_WEEK_1_TAG, MVP_FOURTH_WEEK_2_TAG],
  5: [MVP_FIFTH_WEEK_1_TAG, MVP_FIFTH_WEEK_2_TAG],
  6: [MVP_SIXTH_WEEK_1_TAG, MVP_SIXTH_WEEK_2_TAG],
  7: [MVP_SEVENTH_WEEK_1_TAG, MVP_SEVENTH_WEEK_2_TAG],
  8: [MVP_EIGHTH_WEEK_1_TAG, MVP_EIGHTH_WEEK_2_TAG],
  9: [MVP_NINTH_WEEK_1_TAG, MVP_NINTH_WEEK_2_TAG],
  10: [MVP_TENTH_WEEK_1_TAG, MVP_TENTH_WEEK_2_TAG],
  11: [MVP_ELEVENTH_WEEK_1_TAG, MVP_ELEVENTH_WEEK_2_TAG],
  12: [MVP_TWELFTH_WEEK_1_TAG, MVP_TWELFTH_WEEK_2_TAG],
};

interface Props {
  userActionWeek: number;
}

const ImpactTab: React.FC<Props> = ({ userActionWeek }) => {
  const dataTags = MVP_TAGS_MAPPING[userActionWeek];
  const [ActionModal,setActionModal]=useState(false);
  const [selectedImpact,setSelectedImpact]=useState("");
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: impactData } = useQuery(GET_IMPACT_BY_TAG, {
    variables: { tags: dataTags ?? [] },
    fetchPolicy: "no-cache",
  });

  const impacts = dataTags?.map((tag) => {
    return impactData?.impacts?.nodes.filter((impact: any) => {
      return impact?.dataTags?.includes(tag);
    });
  }).flat();

  const handleModalNavigation=(item:any)=>{
    analyticsService.track({
      event: "clicked_impact_explanation",
      userId: loggedInUserId,
    });
    setActionModal(true);
    setSelectedImpact(item);
  }
  return (
    <View>
      {impacts?.map((impact: any) => {
        if (impact?.image?.url) {
          return (
            <TouchableOpacity
            onPress={()=>{handleModalNavigation(impact)}}
              style={styles.container}
            >
              <Image
                source={{
                  uri: impact?.image?.url,
                }}
                style={styles.image}
              />
            </TouchableOpacity>
          );
        }
        return null;
      })}
       <CompostActionModal
        hide={() => setActionModal(false)}
        isVisible={ActionModal}
        data={selectedImpact}
        onButtonPress={(value: any) => {
          setActionModal(false);
        }}
      />
    </View>
  );
};

export default ImpactTab;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    image: {
        height: undefined,
        width: "100%",
        aspectRatio: 1,
        borderRadius: 16,
    },
});