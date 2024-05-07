import { useQuery } from "@apollo/client";
import InviteUsers from "components/InviteUsers";
import ShadowLoader from "components/ShadowLoading";
import { GET_IMPACT_BY_TAG } from "modules/Objects";
import React, { useEffect, useState } from "react";
import { View, ImageBackground, Text, StyleSheet } from "react-native";

import { useRecoilValue } from "recoil";
import { countValue_Neighborhood } from "screens/ProgramsDetailView/ProgramRefectorFunction";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { getCurrentDimensions } from "utils/layout";

interface Props {
  userActionWeek: number | undefined;
}

const MVP_NEIGHBORHOOD_1_TAG = "cmvp-nabiuorhood-1";
const MVP_NEIGHBORHOOD_2_TAG = "cmvp-nabiuorhood-2";
const tags = [MVP_NEIGHBORHOOD_1_TAG, MVP_NEIGHBORHOOD_2_TAG];

const NeighborhoodImage = ({
  impact,
  userActionWeek,
}: {
  impact: any;
  userActionWeek: number;
}) => {
  const [loading, setLoading] = useState(true);
  const { width } = getCurrentDimensions();

  const imageSize = width - 32;

  return (
    <View style={styles.card}>
      <ImageBackground
        borderRadius={20}
        onLoadStart={() => {
          setLoading(true);
        }}
        onLoadEnd={() => {
          setLoading(false);
        }}
        onLoad={() => {
          setLoading(false);
        }}
        source={{
          uri: impact?.image?.url,
        }}
        style={styles.backgroundImage}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardValueText}>
          {countValue_Neighborhood(userActionWeek * impact.impactUnitValue)}
        </Text>
        <Text style={styles.cardDescriptionText}>{impact.description}</Text>
      </View>
      {loading ? (
        <View
          style={{
            width: imageSize,
            height: imageSize,
            top: 12,
            left: 0,
            position: "absolute",
          }}
        >
          <ShadowLoader height={imageSize} width={imageSize} />
        </View>
      ) : null}
    </View>
  );
};

const NeighborhoodTab: React.FC<Props> = ({ userActionWeek = 0 }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [impacts, setImpacts] = useState<any[]>([]);
  const { data: impactData } = useQuery(GET_IMPACT_BY_TAG, {
    variables: { tags: tags },
    fetchPolicy: "cache-and-network",
  });

  useEffect(() => {
    if (impactData?.impacts?.nodes) {
      const updatedImpacts = tags.map((tag) => {
        const impact = impactData.impacts.nodes.find((impact: any) =>
          impact?.dataTags?.includes(tag)
        );
        return impact;
      });
      setImpacts(updatedImpacts);
    }
  }, [impactData]);

  const onInvitePress = () => {
    analyticsService.track({
      event: "MVP_neighborhood_tab_invite_clicked",
      userId: loggedInUserId,
    });
  };
  return (
    <View style={styles.container}>
      {userActionWeek !== undefined ? (
        <View>
          {impacts?.map((impact: any, index: number) => {
            if (impact?.image?.url) {
              return (
                <NeighborhoodImage
                  key={`neighborhood-image-${index}`}
                  impact={impact}
                  userActionWeek={userActionWeek}
                />
              );
            }

            return null;
          })}
        </View>
      ) : null}
      <View style={styles.invite}>
        <View style={styles.inviteContainer}>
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

const styles = StyleSheet.create({
  inviteContainer: {
    width: "100%",
    backgroundColor: "#F6F7F7",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    height: 219,
  },
  invite: { paddingTop: 12 },
  cardDescriptionText: {
    paddingHorizontal: "15%",
    color: "#FFFF",
    paddingTop: 5,
    fontSize: 14,
    textAlign: "center",
    fontFamily: "gilroy-medium",
    fontWeight: "500",
    lineHeight: 16,
  },
  cardValueText: {
    color: "#FFFF",
    fontSize: 116,
    fontWeight: "700",
    fontFamily: "gilroy-bold",
    lineHeight: 116,
  },
  cardContent: {
    flex: 1,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundImage: {
    width: "100%",
    height: undefined,
    aspectRatio: 1,
  },
  card: {
    paddingTop: 12,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
});
