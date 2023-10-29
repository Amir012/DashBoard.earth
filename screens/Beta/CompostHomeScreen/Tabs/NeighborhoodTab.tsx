import { useQuery } from "@apollo/client";
import InviteUsers from "components/InviteUsers";
import { GET_IMPACT_BY_TAG } from "modules/Objects";
import React from "react";
import { View, ImageBackground, Text } from "react-native";

import { useRecoilValue } from "recoil";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";

interface Props {
  userActionWeek: number | null;
}

const NeighborhoodTab: React.FC<Props> = ({ userActionWeek }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: impactData } = useQuery(GET_IMPACT_BY_TAG, {
    variables: { tags: ["cmvp-nabiuorhood-1", "cmvp-nabiuorhood-2"] },
    fetchPolicy: "no-cache",
  });

  const impacts = impactData?.impacts?.nodes;

  const onInvitePress = () => {
    analyticsService.track({
      event: "MVP_neighborhood_tab_invite_clicked",
      userId: loggedInUserId,
    });
  };

  console.log(userActionWeek);

  return (
    <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 8 }}>
      {!!userActionWeek ? (
        <View>
          {impacts?.map((impact: any) => {
            if (impact?.image?.url) {
              return (
                <View
                  style={{
                    paddingTop: 12,
                    width: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                    borderWidth: 1,
                  }}
                >
                  <ImageBackground
                    source={{
                      uri: impact?.image?.url,
                    }}
                    style={{
                      width: "100%",
                      height: undefined,
                      aspectRatio: 1,
                    }}
                  />
                  <View
                    style={{
                      flex: 1,
                      position: "absolute",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        color: "#FFFF",
                        fontSize: 116,
                        fontWeight: "700",
                        fontFamily: "gilroy-bold",
                        lineHeight: 116,
                      }}
                    >
                      {userActionWeek * impact.impactUnitValue}
                    </Text>
                    <Text
                      style={{
                        color: "#FFFF",
                        paddingTop: 11,
                        fontSize: 14,
                        fontFamily: "gilroy-medium",
                        fontWeight: "500",
                        lineHeight: 16,
                      }}
                    >
                      {impact.description}
                    </Text>
                  </View>
                </View>
              );
            }

            return null;
          })}
        </View>
      ) : null}
      <View style={{ paddingTop: 12 }}>
        <View
          style={{
            width: "100%",
            backgroundColor: "#F6F7F7",
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            height: 219,
          }}
        >
          <InviteUsers
            buttonText={LanguageTranslation("COMPOST_MVP_INVITE_CTA", language)}
            headerText={LanguageTranslation(
              "COMPOST_MVP_INVITE_HEADER",
              language
            )}
            subHeaderText={LanguageTranslation(
              "COMPOST_MVP_INVITE_BODY",
              language
            )}
            onInvitePress={onInvitePress}
          />
        </View>
      </View>
    </View>
  );
};

export default NeighborhoodTab;
