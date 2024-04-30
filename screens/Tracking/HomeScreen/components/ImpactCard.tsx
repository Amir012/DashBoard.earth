import React, { useCallback } from "react";

import {
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRecoilValue } from "recoil";

import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { sharingService } from "services/sharing";
import { imageUrlToBase64 } from "utils/image";
import Share from "assets/svg/Share.svg";
import { analyticsService } from "services/analytics";
import { UserImpact } from "modules/Objects/types";
import Colors from "constants/Colors";

type Props = {
  setActionModal: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedImpact: React.Dispatch<
    React.SetStateAction<UserImpact | undefined>
  >;
  impact: UserImpact;
};

export const ImpactCard: React.FC<Props> = ({
  setActionModal,
  setSelectedImpact,
  impact,
}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const [disabled, setDisabled] = React.useState(false);

  const handleModalNavigation = (item: UserImpact) => {
    analyticsService.track({
      event: "clicked_impact_explanation",
      userId: loggedInUserId,
    });
    setActionModal(true);
    setSelectedImpact(item);
  };

  const bas64Image = React.useMemo(
    () => imageUrlToBase64(impact.image.url),
    [impact.image.url]
  );

  const onShare = useCallback(async () => {
    setDisabled(true);
    const response = await bas64Image;
    const description = LanguageTranslation("MVP_IMPACT_SHARE", language);
    sharingService.share(response, description, description).finally(() => {
      setDisabled(false);
    });

    analyticsService.track({
      event: "clicked_social_media_share",
      userId: loggedInUserId,
    });
  }, []);

  return (
    <TouchableOpacity
      key={impact.id}
      onPress={() => {
        handleModalNavigation(impact);
      }}
      style={styles.container}
      disabled={disabled}
    >
      <Image
        source={{
          uri: impact.pureImage ? impact.pureImage.url : impact.image.url,
        }}
        style={styles.image}
      />
      <TouchableOpacity
        onPress={() => {
          onShare();
        }}
        style={styles.share}
        disabled={disabled}
      >
        {disabled ? (
          <ActivityIndicator
            color={Colors.primaryGround900}
            size="small"
            style={{ flex: 1, position: "relative", left: 5, top: 5 }}
          />
        ) : (
          <Share />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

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
