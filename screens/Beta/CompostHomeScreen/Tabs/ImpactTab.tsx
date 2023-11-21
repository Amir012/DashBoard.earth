import { useQuery } from "@apollo/client";
import CompostActionModal from "components/CompostActionModal";
import { GET_IMPACT_BY_TAG } from "modules/Objects/queries";
import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useRecoilValue } from "recoil";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { getDataTags } from "utils/impact";
import Share from "assets/svg/Share.svg";
import { imageUrlToBase64 } from "utils/image";
import { sharingService } from "services/sharing";
import { LanguageTranslation } from "utils/LanguageData";

interface Props {
  userActionWeek: number;
}

const ImpactTab: React.FC<Props> = ({ userActionWeek }) => {
  const dataTags = getDataTags(userActionWeek);
  const [ActionModal, setActionModal] = useState(false);
  const [selectedImpact, setSelectedImpact] = useState("");
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const language = useRecoilValue(LanguageData);
  const [impacts, setImpacts] = useState<any[]>([]);
  const { data: impactData } = useQuery(GET_IMPACT_BY_TAG, {
    variables: { tags: dataTags ?? [] },
    fetchPolicy: "cache-and-network",
  });

    useEffect(() => {
      const impacts = dataTags
    ?.map((tag) => {
      return impactData?.impacts?.nodes.filter((impact: any) => {
        return impact?.dataTags?.includes(tag);
      });
    })
    .flat();
        setImpacts(impacts);
    }, [impactData]);
  const handleModalNavigation = (item: any) => {
    analyticsService.track({
      event: "clicked_impact_explanation",
      userId: loggedInUserId,
    });
    setActionModal(true);
    setSelectedImpact(item);
  };

  const onShare = useCallback(
    async (impact: any) => {
      if (impact) {
        const response = await imageUrlToBase64(impact?.image?.url);
        const description = LanguageTranslation("MVP_IMPACT_SHARE", language);
        sharingService.share(response, description, description);
      }
      analyticsService.track({
        event: "clicked_social_media_share",
        userId: loggedInUserId,
      });
    },
    [impactData]
  );

  return (
    <View>
      {impacts?.map((impact: any) => {
        if (impact?.image?.url) {
          return (
            <TouchableOpacity
              key={impact?.id}
              onPress={() => {
                handleModalNavigation(impact);
              }}
              style={styles.container}
            >
              <Image
                source={{
                  uri: impact?.pureImage
                    ? impact?.pureImage?.url
                    : impact?.image?.url,
                }}
                style={styles.image}
              />
              <TouchableOpacity
                onPress={() => {
                  onShare(impact);
                }}
                style={styles.share}
              >
                <Share />
              </TouchableOpacity>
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
  share: {
    position: "absolute",
    left: 25,
    top: 20,
  },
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
