import React, { useState, useCallback } from "react";
import { Image, View, TouchableOpacity } from "react-native";
import TitleText from "components/TitleText";
import RegularText from "components/RegularText";
import Colors from "constants/Colors";
import { Action } from "modules/Actions";
import { analytics } from "services/analytics";
import { ActivityIndicator } from "react-native-paper";
import { useSegment } from "../../../hooks/useSegment";
import Typography from "constants/Typography";
import Duration from "components/Duration";
import { LanguageTranslation } from "utils/LanguageData";
import Time from "assets/svg/clockTransparent.svg";
import WhoCompletedProgram from "screens/ProgramsDetailView/components/WhoCompletedProgram";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { styles } from "./styles";
import Good from "../../../assets/svg/Good.svg";
import Returnfinish from "../../../assets/svg/Returnfinish.svg";
import Needfollow from "../../../assets/svg/NeedFollowup.svg";
import Pending from "../../../assets/svg/PendingIcon.svg";

interface Props {
  action?: any;
  onPress(action: Action): void;
  disabled?: boolean;
  trackName?: any;
  data?: any;
  goals?: object;
  trackActions?: any;
  BackgroundColor?: any;
  containerStyle?: any;
  trackTitle?: string;
  completors?: any;
  screenName?: string;
}

const ProgramActionCard: React.FC<Props> = ({
  completors,
  screenName,
  trackName,
  data,
  trackTitle,
  action,
  BackgroundColor,
  onPress,
  disabled,
  containerStyle,
}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  let {
    photo,
    title,
    userActions,
    discoveryDescription,
    callToAction,
    allUserActions,
  } = action;
  title = action?.localeStrings?.title;
  callToAction = action?.localeStrings?.callToAction;
  discoveryDescription = action?.localeStrings?.discoveryDescription;
  const { Segment } = useSegment();
  const [imageLoad, setImage] = useState(true);

  const handlePress = useCallback(() => {
    analytics.getPeople().setOnce({
      $action_cards_opened: 0,
    });

    analytics.getPeople().increment({
      $action_cards_opened: 1,
    });
    onPress(action);
  }, []);

  const handleImage = () => {
    setImage(!imageLoad);
  };

  const getColorForAction = (useractionsData: any) => {
    let index = 0;
    if (
      useractionsData?.length > 1 &&
      useractionsData[0]?.complete === false &&
      useractionsData[0]?.actionStarted === null
    ) {
      index = 1;
    }
    let actionData = useractionsData[index];
    if (actionData) {
      let colorIs = "transparent";
      if (actionData?.action?.selfVerifiable === false) {
        if (actionData?.complete === false) {
          if (actionData?.actionStarted !== null) {
            colorIs = Colors.accentCoral;
          }
        } else {
          if (actionData?.verified === false) {
            if (actionData?.rejected === false) {
              colorIs = Colors.lightYellow;
            } else {
              colorIs = Colors.milanoRed;
            }
          } else {
            colorIs = Colors.parrot;
          }
        }
      } else {
        if (actionData?.complete === false) {
          if (actionData?.actionStarted !== null) {
            colorIs = Colors.accentCoral;
          }
        } else {
          colorIs = Colors.parrot;
        }
      }
      return colorIs;
    }
  };

  const getStatusForAction = (useractionsData: any) => {
    let index = 0;
    if (
      useractionsData?.length > 1 &&
      useractionsData[0]?.complete === false &&
      useractionsData[0]?.actionStarted === null
    ) {
      index = 1;
    }
    let actionData = useractionsData[index];
    if (actionData) {
      if (actionData?.action?.selfVerifiable === false) {
        if (actionData?.complete === false) {
          if (actionData?.actionStarted !== null) {
            return (
              <View style={styles.UpdateStatusbar}>
                <RegularText
                  style={[
                    styles.programActionButtonText,
                    Typography.Label,
                    { color: Colors.black, paddingRight: 5 },
                  ]}
                >
                  {LanguageTranslation("RETURN_AND_FINISH", language)}
                </RegularText>
                <Returnfinish />
              </View>
            );
          }
        } else {
          if (actionData?.verified === false) {
            if (actionData?.rejected === false) {
              return (
                <View style={styles.UpdateStatusbar}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black, paddingRight: 5 },
                    ]}
                  >
                    {LanguageTranslation("ACTION_COMPLETE_PENDING", language)}
                  </RegularText>
                  <Pending />
                </View>
              );
            } else {
              return (
                <View style={styles.UpdateStatusbar}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black, paddingRight: 5 },
                    ]}
                  >
                    {LanguageTranslation("ACTION_COMPLETE_FOLLOW_UP", language)}
                  </RegularText>
                  <Needfollow />
                </View>
              );
            }
          } else {
            return (
              <View style={styles.UpdateStatusbar}>
                <RegularText
                  style={[
                    styles.programActionButtonText,
                    Typography.Label,
                    { color: Colors.black },
                  ]}
                >
                  {LanguageTranslation("COMPLETED", language)}
                </RegularText>
                <Good />
              </View>
            );
          }
        }
      } else {
        if (actionData?.complete === false) {
          if (actionData?.actionStarted !== null) {
            return (
              <View style={styles.UpdateStatusbar}>
                <RegularText
                  style={[
                    styles.programActionButtonText,
                    Typography.Label,
                    { color: Colors.black, paddingRight: 5 },
                  ]}
                >
                  {LanguageTranslation("RETURN_AND_FINISH", language)}
                </RegularText>
                <Returnfinish />
              </View>
            );
          }
        } else {
          return (
            <View style={styles.UpdateStatusbar}>
              <RegularText
                style={[
                  styles.programActionButtonText,
                  Typography.Label,
                  { color: Colors.black },
                ]}
              >
                {LanguageTranslation("COMPLETED", language)}
              </RegularText>
              <Good />
            </View>
          );
        }
      }
    }
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={handlePress}
      style={[styles.programActionContainer, containerStyle]}
    >
      <View
        style={[
          styles.programActionSubContainer,
          {
            backgroundColor: BackgroundColor
              ? BackgroundColor
              : Colors.boldBlue,
          },
        ]}
      >
        <View style={{ width: "100%" }}>
          <View style={styles.programActionImageBackground}>
            <View
              style={[
                styles.programActionImageBackground,
                { position: "absolute", justifyContent: "center" },
              ]}
            >
              <ActivityIndicator
                color={Colors.warmNeutralGround}
                size="small"
              />
            </View>
            <Image
              style={styles.programActionImage}
              source={{ uri: photo?.url }}
              onLoadStart={handleImage}
              onLoadEnd={handleImage}
            />
            <View
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                borderRadius: 10,
                backgroundColor: getColorForAction(userActions?.nodes),
              }}
            >
              {getStatusForAction(userActions?.nodes)}
            </View>
          </View>
          {completors ? (
            <View style={styles.programActionTop}>
              <WhoCompletedProgram
                completors={completors || []}
                totalCount={allUserActions?.totalCount ?? "undefined"}
              />
              {action?.timeRequired === null ||
              (action?.timeRequired?.hours === 0 &&
                action?.timeRequired?.minutes === 0) ? null : (
                <Duration
                  icon={<Time />}
                  iconStyle={{
                    tintColor: Colors.lightYellow,
                  }}
                  textStyle={{
                    color: Colors.lightYellow,
                    fontSize: 10,
                    fontFamily: "karla-bold",
                    lineHeight: 16,
                  }}
                  duration={action?.timeRequired ?? "undefined"}
                />
              )}
            </View>
          ) : null}
          <View style={{ paddingHorizontal: 16, height: 110 }}>
            <TitleText
              style={[styles.programActionTitle, Typography.HeadingSmall]}
              numberOfLines={2}
            >
              {title || "undefined"}
            </TitleText>
            {discoveryDescription !== null ? (
              <RegularText
                style={[
                  styles.programActionDescription,
                  Typography.Bodyregular,
                ]}
                numberOfLines={3}
              >
                {discoveryDescription}
              </RegularText>
            ) : null}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProgramActionCard;
