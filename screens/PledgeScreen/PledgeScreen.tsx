import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Share,
  Dimensions,
  Platform,
} from "react-native";
import { mdStyles, styles } from "./styles";
import BackBold from "assets/svg/BackBold.svg";
import { default as ProgressImage } from "react-native-image-progress";
import Colors from "constants/Colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_ALL_ACTIONS,
  GET_All_Track_and_Action,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_ACTIONS,
} from "modules/Program";
import { Checkbox } from "react-native-paper";
import Button from "components/Button";
import { ActivityIndicator } from "react-native-paper";
import LoadingButton from "components/LoadinButton";
import { useMutation } from "@apollo/client";
import { ACTION_DETAILS, COMPLETE_USER_ACTION } from "modules/Actions";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { actionItemAnalytics } from "screens/ActionScreen/components/ActionsRefactorFunctions";
import MarkDown from "components/MarkDown";

interface Props {
  route: any;
  navigation: any;
}

const PledgeScreen: React.FC<Props> = ({ route, navigation }) => {
  const { Segment } = useSegment();
  const { stepData, data, userActionId, imageURlIS, url, trackName } =
    route?.params;
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [checked, setChecked] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const title = stepData?.localeStrings?.notificationText
    ? stepData?.localeStrings?.notificationText
    : LanguageTranslation("PLEDGE_SOCIAL_SHARE_TEXT", language);

  const completeMutation = async () => {
    setLoading(true);
    const SelectedUserActionItem =
      data?.userAction?.userActionItems?.nodes.find(
        (item: any) => item?.actionItem?.id === stepData.id
      );
    await completeUserAction({
      variables: { userActionItemId: SelectedUserActionItem?.id },
      refetchQueries: [
        ACTION_DETAILS,
        GET_All_Track_and_Action,
        FILTERD_TRACKS_ACTION_LIST,
        GET_ALL_ACTIONS,
        GET_PROGRAM_TRACK_ACTIONS,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
      ],
    });
    actionItemAnalytics(
      "action_item_completed",
      loggedInUserId,
      data?.track,
      data?.action,
      stepData
    );
    navigation.navigate("PledgeShareScreen", {
      trackName,
      stepData,
      data,
      imageURlIS,
      userActionId,
      url,
    });
    setLoading(false);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleAnalytics = () => {
    analytics.track("action_item_shared", {
      action_name: data?.action?.name,
      action_title: data?.action?.localeStrings?.title,
      action_item_type: stepData?.itemType?.name,
      action_item_title: stepData?.name,
      track_name: data?.track?.name,
      track_owner: data?.track?.owner?.displayName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "action_item_shared",
      data: {
        action_name: data?.action?.name,
        action_title: data?.action?.localeStrings?.title,
        action_item_type: stepData?.itemType?.name,
        action_item_title: stepData?.name,
        track_name: data?.track?.name,
        track_owner: data?.track?.owner?.displayName,
      },
    });
  };
  const handlePledgeScreen = async () => {
    handleAnalytics();
    if (Platform.OS === "ios") {
      Share.share({
        title: `${title}`,
        message: `${title}`,
        url,
      });
    } else {
      Share.share({
        message: `${title}\n${url}`,
        url,
      });
    }
  };
  return (
    <View
      style={{
        backgroundColor: Colors.secondrySkyGround,
        height: Dimensions.get("screen").height,
      }}
    >
      <ScrollView
        style={styles.pledgeScroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.headerView}>
          <TouchableOpacity
            onPress={handleBack}
            style={{
              height: 44,
              width: 44,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <BackBold width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
          <View style={styles.headerRowView}>
            <TouchableOpacity
              onPress={handlePledgeScreen}
              style={{ marginLeft: 13 }}
            >
              <MaterialCommunityIcons
                name="share-circle"
                size={24}
                color={Colors.techNotes}
              />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.pledgeTitle}>
          {stepData?.localeStrings?.callToAction}
        </Text>
        <ProgressImage
          renderIndicator={() => <ActivityIndicator color={Colors.black} />}
          style={styles.pledgeImg}
          source={{ uri: stepData?.image?.url }}
        />
        <View style={styles.pledgeContainer}>
          <Checkbox.Android
            onPress={() => setChecked(!checked)}
            status={checked ? "checked" : "unchecked"}
          />
          <View style={[styles.markDownView]}>
            <MarkDown
              description={stepData?.localeStrings?.richDescription ?? ""}
            />
          </View>
        </View>
        {loading ? (
          <LoadingButton containerStyle={styles.pledgeBtn} />
        ) : (
          <Button
            disabled={checked === true ? false : true}
            label={stepData?.localeStrings?.completedButtonText}
            onPress={completeMutation}
            style={styles.pledgeBtn}
          />
        )}
      </ScrollView>
    </View>
  );
};
export default PledgeScreen;
