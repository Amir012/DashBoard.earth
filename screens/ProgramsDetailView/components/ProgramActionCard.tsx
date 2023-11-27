import React, { useState, useCallback } from "react";
import { Image, View, Text, TouchableOpacity } from "react-native";
import TitleText from "components/TitleText";
import RegularText from "components/RegularText";
import Colors from "constants/Colors";
import { Action } from "modules/Actions";
import { analytics } from "services/analytics";
import { ActivityIndicator } from "react-native-paper";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import HalfSun from "assets/svg/halfSun.svg";
import { LanguageData } from "services/state";
import { styles } from "./styles";
import Good from "../../../assets/svg/CheckCircle.svg";
import Returnfinish from "../../../assets/svg/Returnfinish.svg";
import moment from "moment";
interface Props {
  action?: any;
  onPress(action: Action): void;
  containerStyle?: any;
  event?: any;
}

const ProgramActionCard: React.FC<Props> = ({
  action,
  onPress,
  containerStyle,
  event,
}) => {
  const [EndDate, setEndDate] = React.useState("");
  const [EndMonth, setEndMonth] = React.useState("");

  React.useEffect(() => {
    const date = moment(action?.endDate).format("DD");
    const mnth = moment(action?.endDate).format("MMM");
    setEndDate(date);
    setEndMonth(mnth);
  }, []);

  const language = useRecoilValue(LanguageData);
  let { photo, title, userActions, discoveryDescription, callToAction } =
    action;
  title = action?.localeStrings?.title;
  callToAction = action?.localeStrings?.callToAction;
  discoveryDescription = action?.localeStrings?.discoveryDescription;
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
            colorIs = Colors.newGreen;
          }
        }
      } else {
        if (actionData?.complete === false) {
          if (actionData?.actionStarted !== null) {
            colorIs = Colors.accentCoral;
          }
        } else {
          colorIs = Colors.newGreen;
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
      if (actionData?.complete === false) {
        if (actionData?.actionStarted !== null) {
          return (
            <View style={styles.UpdateStatusbar}>
              <RegularText
                style={[
                  styles.programActionButtonText,
                  Typography.GiloryEB_12_line_16,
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
                Typography.GiloryEB_12_line_16,
                { color: Colors.white },
              ]}
            >
              {LanguageTranslation("COMPLETED", language)}
            </RegularText>
            <Good />
          </View>
        );
      }
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[styles.programActionContainer, containerStyle]}
    >
      <View style={[styles.programActionSubContainer]}>
        <View style={{ borderRadius: 10, flex: 1 }}>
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
          {action?.endDate && event ? (
            <View style={{ position: "absolute", top: -1, left: -1 }}>
              <HalfSun />
              <Text style={[styles.impactDate, Typography.HeadingMedium]}>
                {EndMonth} {EndDate}
              </Text>
            </View>
          ) : null}
          <View style={styles.ActionCard_text_Container}>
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
                  Typography.gilroy_semibold,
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
