import Duration from "components/Duration";
import Colors from "constants/Colors";
import * as React from "react";
import { View, TouchableOpacity, Text, Image } from "react-native";
import Time from "assets/svg/clockTransparent.svg";
import Typography from "constants/Typography";
import HalfSun from "assets/svg/halfSun.svg";
import moment from "moment";
import { styles } from "./styles";
import RegularText from "components/RegularText";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import Good from "../../../assets/svg/Good.svg";
import Returnfinish from "../../../assets/svg/Returnfinish.svg";
import Needfollow from "../../../assets/svg/NeedFollowup.svg";
import Pending from "../../../assets/svg/PendingIcon.svg";
interface Props {
  onPressEvent?: any;
  EventData?: any;
  BackgroundColor?: any;
}
const ImpactActionCard: React.FC<Props> = ({
  onPressEvent,
  EventData,
  BackgroundColor,
}) => {
  const language = useRecoilValue(LanguageData);

  let { userActions } = EventData;
  const [EndDate, setEndDate] = React.useState("");
  const [EndMonth, setEndMonth] = React.useState("");

  React.useEffect(() => {
    const date = moment(EventData?.endDate).format("DD");
    const mnth = moment(EventData?.endDate).format("MMM");
    setEndDate(date);
    setEndMonth(mnth);
  }, []);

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
              <View style={{ justifyContent: "center", padding: 8 }}>
                <RegularText
                  style={[
                    styles.programActionButtonText,
                    Typography.Label,
                    { color: Colors.black },
                  ]}
                >
                  {LanguageTranslation("RETURN_AND_FINISH", language)}
                </RegularText>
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
              <View style={{ justifyContent: "center", padding: 8 }}>
                <RegularText
                  style={[styles.programActionButtonText, Typography.Label]}
                >
                  Verified
                </RegularText>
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
            colorIs = Colors.newGroundGreen;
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

  return (
    <TouchableOpacity
      style={[
        styles.impactActionContainer,
        {
          backgroundColor: userActions?.nodes[0]?.complete
            ? Colors.mainlyBlue
            : userActions?.nodes[0]?.actionStarted
            ? Colors.accentCoral
            : "transparent",
        },
      ]}
      onPress={onPressEvent}
    >
      <View style={styles.impactContainer}>
        <Image
          style={styles.impactImg}
          source={{ uri: EventData?.photo?.url }}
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
        {EventData?.endDate ? (
          <View style={{ position: "absolute", top: -1, left: -1 }}>
            <HalfSun />
            <Text style={[styles.impactDate, Typography.HeadingMedium]}>
              {EndMonth} {EndDate}
            </Text>
          </View>
        ) : null}
        <View style={{ marginTop: 10, marginHorizontal: 26 }}>
          <Duration
            icon={<Time />}
            style={{ alignSelf: "flex-end" }}
            textStyle={{
              color: Colors.lightYellow,
              fontSize: 10,
              fontFamily: "karla-bold",
              lineHeight: 16,
              textAlign: "right",
            }}
            duration={EventData?.timeRequired}
          />
        </View>
        <Text
          style={[styles.impactTitle, Typography.HeadingSmall]}
          numberOfLines={1}
        >
          {EventData?.localeStrings?.title}
        </Text>
        <Text
          style={[styles.impactDes, Typography.Bodyregular]}
          numberOfLines={3}
        >
          {EventData?.localeStrings?.discoveryDescription}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
export default ImpactActionCard;
