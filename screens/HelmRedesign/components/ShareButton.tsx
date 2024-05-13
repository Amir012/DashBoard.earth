import React from "react";

import { ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";
import { sharingService } from "services/sharing";
import { LoggedInUserId } from "services/state";
import ShareIcon from "../../../assets/svg/ShareIcon.svg";

export function ShareButton({
  url,
  title,
  message,
  eventName,
}: {
  url: string;
  title: string;
  message: string;
  eventName?: string;
}) {
  const [disabled, setDisabled] = React.useState(false);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onShare = React.useCallback(async () => {
    setDisabled(true);

    sharingService.share(url, title, message).finally(() => {
      setDisabled(false);
    });

    if (eventName != null) {
      analyticsService.track({
        event: eventName,
        userId: loggedInUserId,
      });
    }
  }, []);

  return (
    <TouchableOpacity
      style={styles.button}
      disabled={disabled}
      onPress={onShare}
    >
      {disabled ? (
        <ActivityIndicator color={Colors.primaryGround900} size="small" />
      ) : (
        <ShareIcon />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {},
});
