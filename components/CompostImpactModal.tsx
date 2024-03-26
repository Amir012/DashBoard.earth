import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React, { useCallback, useEffect } from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import ShareCircle from "assets/svg/ShareCircle.svg";
import { sharingService } from "services/sharing";
import { imageUrlToBase64 } from "utils/image";
import { analyticsService } from "services/analytics";
import { useSprouts } from "context/SproutsProvider";
import { useImpacts } from "context/ImpactProvider";
import StreakCounter from "./StreakComponent";
import Button from "./Button";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  isVisible: any;
  hide: any;
  eWasteCompleteion?: boolean;
  onButtonPress: (value: any) => void;
  streakText?: any;
  rewardText?: any;
  header?: any;
  description?: any;
  buttonText?: any;
  shareText?: any;
  userId?: any;
  loading?: boolean;
  ShareButton?:boolean;
  PlantBaseStyle?:boolean;
}
const CompostImpactModal: React.FC<Props> = ({
  isVisible,
  hide,
  eWasteCompleteion,
  streakText,
  onButtonPress,
  loading,
  rewardText,
  header,
  description,
  buttonText,
  shareText,
  userId,
  ShareButton,
  PlantBaseStyle,
}) => {
  const { currentStreak } = useSprouts();
  const { getUserImpacts, impacts } = useImpacts();

  useEffect(() => {
    getUserImpacts();
  }, [getUserImpacts]);

  const onSharePress = useCallback(async () => {
    if (impacts && impacts?.length > 0) {
      const impact: any = impacts[0];
      const description = shareText;
      const response = await imageUrlToBase64(impact?.image?.url);
      sharingService.share(response, description, description);
    }
    analyticsService.track({
      event: "clicked_social_media_share",
      userId: userId,
    });
  }, [impacts]);

  return (
    <Modal
      hasBackdrop={false}
      isVisible={isVisible}
      onBackdropPress={hide}
      style={{
        justifyContent: "flex-end",
        margin: 0,
        backgroundColor: "#25383788",
      }}
    >
      <View style={styles.container}>
        <View>
          <Image
            style={styles.image}
            source={require("../assets/images/eco-recycle_360.gif")}
            resizeMode={"contain"}
          />
        </View>
        <View>
          <Text style={[styles.textHeading,{marginBottom:PlantBaseStyle?19:0}]}>{header}</Text>
        </View>
        <StreakCounter
          currentStreak={currentStreak}
          eWasteCompleted={eWasteCompleteion}
          streakText={streakText}
          reward={rewardText}
        />
        <View>
          <Text style={styles.text}>{description}</Text>
        </View>
        <View style={styles.actions}>
          {loading ? (
            <ActivityIndicator
              color={Colors.primaryGround900}
              size="small"
              style={{ flex: 1 }}
            />
          ) : (
            <Button
              style={[styles.button_view]}
              type="primary"
              labelStyle={styles.modal_button}
              label={buttonText}
              onPress={() => onButtonPress(true)}
              button_compost={true}
            />
          )}
         {!ShareButton && (impacts && (!eWasteCompleteion) ? (
            <TouchableOpacity onPress={onSharePress} style={styles.share}>
              <ShareCircle />
            </TouchableOpacity>
          ) : null)}
        </View>
      </View>
    </Modal>
  );
};

export default CompostImpactModal;

const styles = StyleSheet.create({
  share: { paddingLeft: 11 },
  actions: { flexDirection: "row", paddingBottom: 50 },
  container: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
    paddingTop: 13,
    padding: 16,
    paddingHorizontal: 32,
  },
  image: {
    height: 170,
    width: 160,
    marginBottom: 20,
  },
  textHeading: {
    ...Typography.Nice_work,
    color: Colors.primaryGround900,
  },
  title: {
    color: Colors.warmNeutralGround,
    ...Typography.Notifications,
    textAlign: "center",
    marginHorizontal: 20,
  },
  text: {
    textAlign: "center",
    paddingTop: 32,
    paddingBottom: 40,
    paddingHorizontal: 4,
    ...Typography.gilroy_medium,
    color: Colors.primaryGround900,
  },
  button_view: {
    flex: 1,
    ...Typography.gilroy_medium,
    backgroundColor: Colors.primaryGround900,
    height: 56,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  modal_button: {
    color: Colors.white,
    ...Typography.Actiontitles,
  },
});
