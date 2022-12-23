import React, { useCallback, useMemo } from "react";
import { View, TouchableOpacity } from "react-native";
import TitleText from "components/TitleText";
import RegularText from "components/RegularText";
import Colors from "constants/Colors";
import { Action } from "modules/Actions";
import { ActivityIndicator } from "react-native-paper";
import Typography from "constants/Typography";
import Duration from "components/Duration";
import Time from "assets/svg/clockBoldBlue.svg";
import BellIconBackGround from "assets/svg/VectorbellIcon.svg";
import { styles } from "../styles";
import moment from "moment";
import BellIcon from "assets/svg/BellIcon.svg";
import AttentionBellIcon from "assets/svg/AttentionBellIcon.svg";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";

interface Props {
  action?: any;
  onPress(action: Action): void;
  disabled?: boolean;
  goals?: object;
  trackActions?: Array<any>;
  BackgroundColor?: any;
  trackTitle?: string;
  trackName?: any;
  TreesData?: any;
  screenName?: string;
}

const ProgramRecurringCard: React.FC<Props> = ({
  TreesData,
  trackTitle,
  action,
  onPress,
  trackName,
  disabled,
  screenName,
}) => {
  const { Segment } = useSegment();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  let { title, discoveryDescription, userActions, callToAction, tags } = action;
  title = action?.localeStrings?.title;
  discoveryDescription = action?.localeStrings?.discoveryDescription;
  const handlePress = useCallback(() => {
    analytics.track('action card - open program', {
      $ownerName: trackTitle,
      $care_track_name: TreesData?.track?.name,
      $type: callToAction,
      $name: action?.title,
      $id: action?.id,
      '# users completed': userActions?.totalCount ?? 'undefined',
      $previous_screen: screenName,
      $action_program_name: TreesData?.track?.name,
      $action_tags: tags || [],
    });
    Segment?.cio?.track(loggedInUserId,{name:'action card - open program', data:{
      'OwnerName': trackTitle,
      'Type': callToAction,
      'Care track name': TreesData?.track?.name,
      'Name': action?.title,
      id: action?.id,
      '# users completed': userActions?.totalCount ?? 'undefined',
      'Previous screen': screenName,
      'Action program name': TreesData?.track?.name,
      'Action tags': tags || [],
    }});
    onPress(action);
  }, []);

  const getRecurringDay = (action: any, TreesData: any) => {
    let actionDay = "Today";
    const dataIs = TreesData?.userActions?.nodes?.find(
      (value: any) => action?.id === value?.action?.id
    );
    if (dataIs) {
      actionDay = dateDisplaying(
        dataIs?.updatedAt,
        dataIs?.action?.recurringInterval?.days,
        dataIs?.action?.title
      );
    } else {
      actionDay = dateDisplaying(
        action?.createdAt,
        action?.recurringInterval?.days,
        action?.title
      );
    }
    return actionDay;
  };

  const dateDisplaying = (dateIs: any, intervalDate: any, title: string) => {
    let display = "Today";
    let start = moment(dateIs).format("YYYY-MM-DD");
    let end = moment();
    let days = end.diff(start, "days");
    let interval = intervalDate - days;
    if (interval > 0) {
      display = moment().add(interval, "days").format("MMM DD");
    }
    if (moment().add(interval, "days") < moment()) {
      display = "Now";
    }
    return display;
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={handlePress}
      style={[styles.RecurringContainer]}
    >
      <View style={styles.RecurringsubContainer}>
        <View style={{ width: "100%" }}>
          <View style={styles.RecurringImageBackground}>
            <View
              style={[
                styles.RecurringImageBackground,
                { position: "absolute", justifyContent: "center" },
              ]}
            >
              <ActivityIndicator
                color={Colors.warmNeutralGround}
                size="small"
              />
            </View>
            <View style={{ flexDirection: "row" }}>
              <View
                style={{ width: "35%", height: 136, justifyContent: "center" }}
              >
                <BellIconBackGround
                  style={{ position: "absolute", top: 0, left: -2 }}
                />
                {["Today", "Now"].includes(
                  getRecurringDay(action, TreesData)
                ) ? (
                  <AttentionBellIcon style={{ alignSelf: "center" }} />
                ) : (
                  <BellIcon style={{ alignSelf: "center" }} />
                )}
              </View>
              <View
                style={{
                  marginVertical: 30,
                  width: "65%",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TitleText style={[styles.headerTitle]} numberOfLines={1}>
                  {"ONGOING CARE"}
                </TitleText>
                <TitleText
                  style={[styles.RecurringHeaderDate]}
                  numberOfLines={2}
                >
                  {getRecurringDay(action, TreesData)}
                </TitleText>
              </View>
            </View>
          </View>
          <View style={styles.top}>
            {action?.timeRequired === null ||
            (action?.timeRequired?.hours === 0 &&
              action?.timeRequired?.minutes === 0) ? null : (
              <Duration
                icon={<Time />}
                textStyle={{
                  color: Colors.techNotes,
                  fontSize: 10,
                  fontFamily: "karla-bold",
                  lineHeight: 16,
                }}
                duration={action?.timeRequired ?? "undefined"}
              />
            )}
          </View>
          <View style={{ paddingHorizontal: 16, height: 110 }}>
            <TitleText
              style={[styles.RecurringTitle, Typography.HeadingSmall]}
              numberOfLines={2}
            >
              {title || "undefined"}
            </TitleText>
            <RegularText
              style={[styles.RecurringDescription, Typography.Bodyregular]}
              numberOfLines={3}
            >
              {discoveryDescription ? discoveryDescription : "undefined"}
            </RegularText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProgramRecurringCard;
